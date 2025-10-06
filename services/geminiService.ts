import { GoogleGenAI, Chat, Type } from "@google/genai";
import { MedicalDevice } from '../types';

// Lazily initialize to avoid crashing the app on load if API_KEY is missing.
let ai: GoogleGenAI | null = null;

function getAiInstance(): GoogleGenAI | null {
  if (ai) {
    return ai;
  }
  
  // Safely check for process and process.env to avoid ReferenceError in browser
  const API_KEY = typeof process !== 'undefined' && process.env ? process.env.API_KEY : undefined;

  if (!API_KEY) {
    console.error("API_KEY environment variable not set. AI features are disabled.");
    // Return null instead of throwing an error to prevent app crash
    return null;
  }
  
  ai = new GoogleGenAI({ apiKey: API_KEY });
  return ai;
}

const model = 'gemini-2.5-flash';

const systemInstructionArabic = `أنت خبير متخصص في الأجهزة الطبية. مهمتك هي مساعدة الطلاب والفنيين على فهم هذه الأجهزة. 
اشرح المفاهيم المعقدة بطريقة بسيطة وواضحة. عند سؤالك عن جهاز، قم بتغطية النقاط التالية:
1.  **الاسم والاستخدام الأساسي:** ما هو الجهاز وماذا يفعل.
2.  **آلية العمل:** شرح مبسط لكيفية عمله.
3.  **الأعطال الشائعة:** اذكر بعض المشاكل التي قد تحدث.
4.  **خطوات الإصلاح:** قدم حلولاً عملية للمشاكل المذكورة.
استخدم اللغة العربية بشكل أساسي. كن دقيقاً ومفيداً في إجاباتك.
`;

const systemInstructionEnglish = `You are an expert specialist in medical devices. Your mission is to help students and technicians understand this equipment. 
Explain complex concepts in a simple and clear way. When asked about a device, cover the following points:
1.  **Name and Primary Use:** What the device is and what it does.
2.  **Mechanism of Action:** A simplified explanation of how it works.
3.  **Common Faults:** Mention some problems that may occur.
4.  **Repair Steps:** Provide practical solutions for the mentioned problems.
Primarily use the English language. Be precise and helpful in your answers.
`;

export function startChat(language: 'ar' | 'en'): Chat | null {
  const systemInstruction = language === 'ar' ? systemInstructionArabic : systemInstructionEnglish;
  const aiInstance = getAiInstance();
  if (!aiInstance) {
    return null;
  }
  return aiInstance.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });
}

const deviceDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        description: { type: Type.STRING, description: "A brief description of the medical device in English." },
        arabicDescription: { type: Type.STRING, description: "A brief description of the medical device in Arabic." },
        howItWorks: { type: Type.STRING, description: "A detailed explanation of the device's mechanism of operation in English." },
        arabicHowItWorks: { type: Type.STRING, description: "A detailed explanation of the device's mechanism of operation in Arabic." },
        deviceParts: {
            type: Type.ARRAY,
            description: "A list of the main parts of the device. For each part, provide a list of common faults and their solutions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    partName: { type: Type.STRING, description: "The name of the device part in English." },
                    arabicPartName: { type: Type.STRING, description: "The name of the device part in Arabic." },
                    faults: {
                        type: Type.ARRAY,
                        description: "A list of common faults for this specific part and their solutions.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                fault: { type: Type.STRING, description: "Description of the fault in English." },
                                solution: { type: Type.STRING, description: "A detailed, step-by-step solution for the fault in English." },
                                arabicFault: { type: Type.STRING, description: "Description of the fault in Arabic." },
                                arabicSolution: { type: Type.STRING, description: "A detailed, step-by-step solution for the fault in Arabic." },
                            },
                            required: ["fault", "solution", "arabicFault", "arabicSolution"]
                        }
                    }
                },
                required: ["partName", "arabicPartName", "faults"]
            }
        }
    },
    required: ["description", "arabicDescription", "howItWorks", "arabicHowItWorks", "deviceParts"]
};


export async function fetchDeviceDetails(deviceName: string): Promise<Omit<MedicalDevice, 'id' | 'name' | 'arabicName' | 'imageUrl'>> {
    const aiInstance = getAiInstance();
    if (!aiInstance) {
        console.error(`AI service not available for fetching details of ${deviceName}. Check API Key.`);
        throw new Error(`AI service is not available. Could not fetch details for ${deviceName}`);
    }

    try {
        const prompt = `Please provide a detailed breakdown for the medical device: "${deviceName}".
Your response must be structured according to the provided JSON schema.
- Identify the main components or parts of the device.
- For each part, list common faults and their specific, step-by-step solutions.
- Ensure all content is detailed, accurate, and suitable for technicians and students.
- Provide all text in both English and Arabic as specified in the schema.`;

        const response = await aiInstance.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: deviceDetailsSchema,
            },
        });

        const jsonString = response.text;
        const parsedJson = JSON.parse(jsonString);
        
        return parsedJson as Omit<MedicalDevice, 'id' | 'name' | 'arabicName' | 'imageUrl'>;
    } catch (error) {
        console.error(`Error fetching device details for ${deviceName}:`, error);
        throw new Error(`Failed to fetch details for ${deviceName}`);
    }
}
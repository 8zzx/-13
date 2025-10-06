import React from 'react';
import { MedicalDevice, Fault, DevicePart } from '../types';

interface DeviceDetailModalProps {
  device: MedicalDevice;
  onClose: () => void;
  language: 'ar' | 'en';
}

const DetailSection: React.FC<{ title: string; children: React.ReactNode, icon: string }> = ({ title, children, icon }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400 mb-3 flex items-center gap-3">
            <i className={`fa-solid ${icon}`}></i>
            <span>{title}</span>
        </h3>
        <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
    </div>
);

const FaultItem: React.FC<{ fault: Fault; language: 'ar' | 'en' }> = ({ fault, language }) => (
    <div className="bg-teal-50 dark:bg-gray-700/50 p-4 rounded-lg ltr:border-l-4 rtl:border-r-4 border-teal-500 dark:border-teal-400">
        <p className="font-semibold text-gray-800 dark:text-gray-100"><i className="fa-solid fa-triangle-exclamation text-yellow-500 mx-2"></i>{language === 'ar' ? 'العطل' : 'Fault'}: {language === 'ar' ? fault.arabicFault : fault.fault}</p>
        <p className="mt-2 text-gray-600 dark:text-gray-300"><i className="fa-solid fa-screwdriver-wrench text-green-600 dark:text-green-400 mx-2"></i>{language === 'ar' ? 'الحل' : 'Solution'}: {language === 'ar' ? fault.arabicSolution : fault.solution}</p>
    </div>
);

const PartFaults: React.FC<{ part: DevicePart; language: 'ar' | 'en' }> = ({ part, language }) => (
    <div className="mb-6 last:mb-0">
        <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-md ltr:border-l-4 rtl:border-r-4 border-teal-600 dark:border-teal-500">
            {language === 'ar' ? part.arabicPartName : part.partName}
        </h4>
        <div className="space-y-3 ltr:pl-4 rtl:pr-4">
            {part.faults.map((fault, index) => (
                <FaultItem key={index} fault={fault} language={language} />
            ))}
        </div>
    </div>
);

const DeviceDetailModal: React.FC<DeviceDetailModalProps> = ({ device, onClose, language }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up text-gray-800 dark:text-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 ltr:right-4 rtl:left-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors z-10 w-10 h-10 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full flex items-center justify-center"
          aria-label="Close"
        >
          <i className="fa-solid fa-times text-xl"></i>
        </button>
        
        <div className="p-6 md:p-10">
            <img src={device.imageUrl} alt={device.name} className="w-full h-64 object-cover rounded-lg mb-6" />
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">{language === 'ar' ? device.arabicName : device.name}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{language === 'ar' ? device.arabicDescription : device.description}</p>

            <div className="space-y-8">
                {device.howItWorks && (
                    <DetailSection title={language === 'ar' ? "آلية العمل" : "How It Works"} icon="fa-cogs">
                        <p>{language === 'ar' ? device.arabicHowItWorks : device.howItWorks}</p>
                    </DetailSection>
                )}

                {device.deviceParts && device.deviceParts.length > 0 && (
                    <DetailSection title={language === 'ar' ? "المكونات، الأعطال الشائعة، والحلول" : "Components, Common Faults & Solutions"} icon="fa-wrench">
                        {device.deviceParts.map((part, index) => (
                            <PartFaults key={index} part={part} language={language} />
                        ))}
                    </DetailSection>
                )}
            </div>
        </div>

      </div>
      <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DeviceDetailModal;
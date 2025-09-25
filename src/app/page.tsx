'use client';

import { useState } from 'react';
import { FileText, Settings } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Toolbar from '@/components/Toolbar';
import PDFViewer from '@/components/PDFViewer';
import FileUpload from '@/components/FileUpload';
import ConversionTools from '@/components/ConversionTools';
import SecurityTools from '@/components/SecurityTools';
import SignatureTools from '@/components/SignatureTools';

export default function Home() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [activeTool, setActiveTool] = useState<string>('select');
  const [showConversionTools, setShowConversionTools] = useState(false);
  const [showSecurityTools, setShowSecurityTools] = useState(false);
  const [showSignatureTools, setShowSignatureTools] = useState(false);

  const handleFileSelect = (file: File) => {
    setPdfFile(file);
    setPdfUrl(URL.createObjectURL(file));
  };

  const handleUrlLoad = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const file = new File([blob], 'document.pdf', { type: 'application/pdf' });
      handleFileSelect(file);
    } catch (error) {
      throw new Error('Erro ao carregar PDF da URL');
    }
  };

  const handleToolAction = (action: string) => {
    switch (action) {
      case 'convert':
        setShowConversionTools(true);
        break;
      case 'protect':
        setShowSecurityTools(true);
        break;
      case 'signature':
        setShowSignatureTools(true);
        break;
      default:
        setActiveTool(action);
    }
  };

  const handleSignatureCreate = (signatureData: string) => {
    // Handle signature creation - this would typically add the signature to the PDF
    console.log('Signature created:', signatureData);
    setActiveTool('signature');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">PDFMaster Pro</h1>
              <span className="ml-3 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                v2.0
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              {pdfFile && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <FileText className="h-4 w-4" />
                  <span className="max-w-32 truncate">{pdfFile.name}</span>
                  <span className="text-gray-400">•</span>
                  <span>{(pdfFile.size / 1024 / 1024).toFixed(1)} MB</span>
                </div>
              )}
              
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        {pdfFile && (
          <Sidebar 
            isOpen={true}
            onToggle={() => {}}
            currentTool={activeTool} 
            onToolChange={handleToolAction}
          />
        )}

        {/* Content Area */}
        <div className="flex-1 flex flex-col">
          {pdfFile ? (
            <>
              <Toolbar 
                currentTool={activeTool}
                onToolChange={setActiveTool}
                pdfFile={pdfFile}
              />
              <PDFViewer 
                pdfUrl={pdfUrl}
                currentTool={activeTool}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="max-w-2xl w-full">
                <div className="text-center mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <FileText className="h-12 w-12 text-white" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Bem-vindo ao PDFMaster Pro
                  </h2>
                  
                  <p className="text-lg text-gray-600 mb-8">
                    A solução completa para visualizar, editar e converter seus documentos PDF
                  </p>
                </div>

                <FileUpload 
                  onFileSelect={handleFileSelect}
                  onUrlLoad={handleUrlLoad}
                  acceptedTypes={['.pdf']}
                  maxSize={50}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {showConversionTools && (
        <ConversionTools
          pdfFile={pdfFile}
        />
      )}

      {showSecurityTools && (
        <SecurityTools
          pdfFile={pdfFile}
        />
      )}

      {showSignatureTools && (
        <SignatureTools
          isOpen={showSignatureTools}
          onClose={() => setShowSignatureTools(false)}
          onSignatureCreate={handleSignatureCreate}
        />
      )}
    </div>
  );
}

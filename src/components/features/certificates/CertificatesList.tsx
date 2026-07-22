import React from 'react';
import { motion } from 'motion/react';
import { Award, Download, Share2 } from 'lucide-react';
import { Certificate } from '../../../types';

interface CertificatesListProps {
  certificates: Certificate[];
  onShowToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function CertificatesList({ certificates, onShowToast }: CertificatesListProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display font-bold text-lg text-white">Verified Digital Certificates</h3>
        <p className="text-xs text-gray-400">These official GDGoC Chapter credentials are auto-generated from verified real-time coordinate check-ins.</p>
      </div>

      {certificates.length === 0 ? (
        <div className="border border-dashed border-white/10 p-12 rounded-2xl text-center text-xs text-gray-500">
          You do not have any certificates issued yet. Complete an upcoming workshop and scan the attendance QR.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map(cert => (
            <motion.div 
              whileHover={{ scale: 1.01, y: -4 }}
              key={cert.id} 
              className="p-6 rounded-2xl border border-blue-500/20 bg-gradient-to-b from-blue-950/10 to-transparent flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-blue-500/5 blur-[40px]" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full uppercase font-bold border border-emerald-500/10">✓ Verified Credentials</span>
                    <div className="text-[10px] text-gray-500 font-mono mt-2 uppercase tracking-wide">ID: {cert.certificateId}</div>
                  </div>
                  <div className="text-right">
                    <Award className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="font-display font-bold text-base text-white">{cert.eventName}</h4>
                  <p className="text-xs text-gray-400 mt-2">Issued to: <strong className="text-white">{cert.studentName}</strong></p>
                  <p className="text-xs text-gray-400 mt-1">By GDGoC Mentor: <strong className="text-white">{cert.organizerName}</strong></p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="font-mono text-[8px] text-gray-600 line-clamp-1 max-w-xs uppercase">
                  Sig: {cert.digitalSignature}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(cert.qrVerificationUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share on LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onShowToast('Generating Signed PDF file for download...', 'info');
                    }}
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

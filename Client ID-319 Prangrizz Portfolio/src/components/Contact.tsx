import React from 'react';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-800/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold text-white mb-8 font-orbitron">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>
        
        <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
          Ready to bring your Roblox game idea to life? Let's discuss your project and create something amazing together.
        </p>

        <div className="flex justify-center space-x-8">
          {/* Discord */}
          <a
            href="#"
            className="group flex flex-col items-center space-y-3 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm hover:scale-105"
          >
            <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center group-hover:bg-indigo-600/30 transition-colors duration-300">
              <svg className="w-8 h-8 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">Discord</h3>
              <p className="text-slate-400 text-sm">Join my server for quick chat</p>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:prangizz@example.com"
            className="group flex flex-col items-center space-y-3 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm hover:scale-105"
          >
            <div className="w-16 h-16 bg-cyan-600/20 rounded-full flex items-center justify-center group-hover:bg-cyan-600/30 transition-colors duration-300">
              <Mail className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">Email</h3>
              <p className="text-slate-400 text-sm">Send me a detailed message</p>
            </div>
          </a>
        </div>

        {/* Additional info */}
        <div className="mt-12 text-slate-400">
          <p className="mb-2">💼 Available for freelance projects</p>
          <p className="mb-2">⚡ Usually responds within 24 hours</p>
          <p>🌟 Open to both small scripts and large game development</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
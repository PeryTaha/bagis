import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MediDonate - Decentralized Medical Donations',
  description: 'Help patients in need through blockchain-powered crowdfunding on Stellar',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              console.log('🔍 Freighter detection script loaded');
              console.log('Initial window.freighterApi:', window.freighterApi);
              
              let checkCount = 0;
              const checkInterval = setInterval(() => {
                checkCount++;
                if (window.freighterApi) {
                  console.log('✅ Freighter detected after', checkCount * 100, 'ms');
                  console.log('Freighter API:', window.freighterApi);
                  clearInterval(checkInterval);
                }
                if (checkCount >= 100) {
                  console.log('❌ Freighter not detected after 10 seconds');
                  console.log('All window keys with "freight":', Object.keys(window).filter(k => k.toLowerCase().includes('freight')));
                  clearInterval(checkInterval);
                }
              }, 100);
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Logo ve Açıklama */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🏥</span>
                  <span className="text-xl font-bold">MediDonate</span>
                </div>
                <p className="text-sm text-gray-400">
                  Stellar blockchain üzerinde merkezi olmayan tıbbi bağış platformu. 
                  Şeffaf, güvenli ve sınırsız.
                </p>
              </div>

              {/* Hızlı Linkler */}
              <div>
                <h3 className="font-semibold mb-4">Hızlı Linkler</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <Link href="/" className="hover:text-white transition-colors">
                      Kampanyalar
                    </Link>
                  </li>
                  <li>
                    <Link href="/create" className="hover:text-white transition-colors">
                      Kampanya Oluştur
                    </Link>
                  </li>
                  <li>
                    <Link href="/guvenlik" className="hover:text-white transition-colors">
                      Güvenlik ve Şeffaflık
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Teknoloji */}
              <div>
                <h3 className="font-semibold mb-4">Teknoloji</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <span>⚡</span>
                    <span>Stellar Blockchain</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🦀</span>
                    <span>Soroban Smart Contracts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>⚛️</span>
                    <span>Next.js & TypeScript</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>👛</span>
                    <span>Freighter Wallet</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Alt Bilgi */}
            <div className="border-t border-gray-700 pt-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-400">
                  ⚠️ Educational prototype - Testnet only
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>Built with ❤️ for Stellar</span>
                  <span>•</span>
                  <a 
                    href="https://github.com/yourusername/medidonate" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

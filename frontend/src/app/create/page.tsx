'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getWalletAddress, connectWallet } from '@/services/stellar'
import { createCampaign } from '@/services/contract'

export default function CreateCampaign() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [checkingWallet, setCheckingWallet] = useState(true)
  
  const [formData, setFormData] = useState({
    patientName: '',
    title: '',
    description: '',
    targetAmount: '',
    imageUrl: '',
  })
  
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [documentFiles, setDocumentFiles] = useState<File[]>([])

  // Cüzdan kontrolü - her 1 saniyede bir kontrol et
  useEffect(() => {
    checkWallet()
    const interval = setInterval(checkWallet, 1000)
    return () => clearInterval(interval)
  }, [])

  const checkWallet = async () => {
    try {
      const address = await getWalletAddress()
      if (address) {
        setWalletAddress(address)
      } else {
        setWalletAddress(null)
      }
    } catch (err) {
      console.error('Wallet check error:', err)
    } finally {
      setCheckingWallet(false)
    }
  }

  const handleConnectWallet = async () => {
    try {
      setLoading(true)
      setError(null)
      const address = await connectWallet()
      setWalletAddress(address)
    } catch (err: any) {
      // Freighter yok, manuel giriş iste
      const input = window.prompt('Stellar cüzdan adresinizi girin:')
      if (input && input.length === 56 && input.startsWith('G')) {
        setWalletAddress(input)
        setError(null)
      } else if (input) {
        setError('Geçersiz adres!')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Dosya boyutu kontrolü (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Görsel boyutu 5MB\'dan küçük olmalıdır')
        return
      }

      // Dosya tipi kontrolü
      if (!file.type.startsWith('image/')) {
        setError('Lütfen geçerli bir görsel dosyası seçin')
        return
      }

      setImageFile(file)
      
      // Preview oluştur
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    // Maksimum 5 belge
    if (documentFiles.length + files.length > 5) {
      setError('Maksimum 5 belge yükleyebilirsiniz')
      return
    }

    // Her dosya max 10MB
    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Her belge maksimum 10MB olmalıdır')
        return
      }
    }

    setDocumentFiles([...documentFiles, ...files])
  }

  const removeDocument = (index: number) => {
    setDocumentFiles(documentFiles.filter((_, i) => i !== index))
  }

  const uploadImage = async (file: File): Promise<string> => {
    // Gerçek uygulamada burası bir image hosting servisine yükler
    // Örnek: Imgur, Cloudinary, AWS S3, IPFS vb.
    
    // Şimdilik base64 olarak döndürüyoruz (demo için)
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        // Gerçek uygulamada burası API'ye gönderilir ve URL döner
        // resolve(uploadedImageUrl)
        
        // Demo için varsayılan görsel
        resolve('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800')
      }
      reader.readAsDataURL(file)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      setLoading(true)
      setError(null)

      // Validasyon
      if (!formData.patientName || !formData.title || !formData.description || !formData.targetAmount) {
        setError('Lütfen tüm zorunlu alanları doldurun')
        return
      }

      // Belge kontrolü
      if (documentFiles.length === 0) {
        setError('En az 1 tıbbi belge yüklemeniz zorunludur')
        return
      }

      const targetAmount = parseFloat(formData.targetAmount)
      if (isNaN(targetAmount) || targetAmount <= 0) {
        setError('Geçerli bir hedef tutar girin')
        return
      }

      // Cüzdan kontrolü
      const walletAddress = await getWalletAddress()
      if (!walletAddress) {
        setError('Lütfen önce cüzdanınızı bağlayın')
        return
      }

      // Kampanya oluştur
      let imageUrl = formData.imageUrl
      
      // Eğer dosya yüklendiyse, önce görseli yükle
      if (imageFile) {
        imageUrl = await uploadImage(imageFile)
      }
      
      const campaignId = await createCampaign(
        walletAddress,
        formData.patientName,
        formData.title,
        formData.description,
        Math.floor(targetAmount * 10000000), // XLM to stroops
        imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800'
      )

      alert(`✅ Kampanya başarıyla oluşturuldu!\n\nKampanya ID: ${campaignId}`)
      router.push('/')
      
    } catch (err: any) {
      console.error('Kampanya oluşturma hatası:', err)
      setError(err.message || 'Kampanya oluşturulamadı. Lütfen tekrar deneyin.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <button
          onClick={() => router.push('/')}
          className="text-blue-600 hover:underline flex items-center gap-2"
        >
          ← Ana Sayfaya Dön
        </button>
      </div>

      {/* Cüzdan Kontrolü */}
      {checkingWallet ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Cüzdan kontrol ediliyor...</p>
        </div>
      ) : !walletAddress ? (
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">👛</div>
            <h2 className="text-2xl font-bold mb-2">Cüzdan Bağlantısı Gerekli</h2>
            <p className="text-gray-600 mb-6">
              Kampanya oluşturmak için önce cüzdanınızı bağlamalısınız
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-blue-800 font-semibold mb-2">📌 Neden cüzdan gerekli?</p>
              <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                <li>Cüzdan adresiniz kampanya sahibi olarak kaydedilir</li>
                <li>Bağışlar doğrudan sizin cüzdanınıza gelir</li>
                <li>Blockchain üzerinde kimliğinizi doğrular</li>
              </ul>
            </div>
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
              <p className="text-yellow-800 font-semibold text-lg">
                👆 Sağ üstteki <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">👛 Cüzdan Bağla</span> butonuna tıklayın
              </p>
              <p className="text-yellow-700 text-sm mt-2">
                Cüzdanı bağladıktan sonra bu sayfa otomatik güncellenecek
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Bağlı Cüzdan Bilgisi */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-green-800 mb-2">
              ✅ Cüzdan Bağlı
            </p>
            <p className="text-xs text-green-700 font-mono break-all">
              {walletAddress}
            </p>
          </div>

          <h1 className="text-3xl font-bold mb-2">Yeni Kampanya Oluştur</h1>
          <p className="text-gray-600 mb-8">
            Sevdikleriniz için bağış kampanyası başlatın
          </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Hasta Adı */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Hasta Adı <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="Örn: Ahmet Yılmaz"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
              required
            />
          </div>

          {/* Kampanya Başlığı */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Kampanya Başlığı <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Örn: Ahmet'in Kalp Ameliyatı İçin Yardım"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
              required
            />
          </div>

          {/* Açıklama */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Kampanya Hikayesi <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Hastanın durumunu ve neden yardıma ihtiyaç duyduğunu detaylı bir şekilde anlatın..."
              rows={8}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none resize-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Detaylı ve samimi bir hikaye, daha fazla bağış almanıza yardımcı olur
            </p>
          </div>

          {/* Hedef Tutar */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Hedef Tutar (XLM) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="targetAmount"
              value={formData.targetAmount}
              onChange={handleChange}
              placeholder="Örn: 50000"
              min="1"
              step="0.01"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Tedavi için gereken toplam tutarı XLM cinsinden girin
            </p>
          </div>

          {/* Tıbbi Belgeler */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Tıbbi Belgeler <span className="text-red-500">*</span>
            </label>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <div className="text-center">
                <div className="text-3xl mb-2">📄</div>
                <label className="cursor-pointer">
                  <span className="text-sm text-blue-600 hover:underline font-medium">
                    Belge Yükle
                  </span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={handleDocumentChange}
                    className="hidden"
                    required
                  />
                </label>
                <p className="text-xs text-gray-500 mt-2">
                  PDF, JPG, PNG, DOC (Max 10MB/dosya, Max 5 dosya)
                </p>
                <p className="text-xs text-red-600 mt-1 font-semibold">
                  En az 1 belge yüklemeniz zorunludur
                </p>
              </div>
            </div>

            {/* Yüklenen Belgeler */}
            {documentFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium text-gray-700">Yüklenen Belgeler:</p>
                {documentFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">
                        {file.type.includes('pdf') ? '📕' : 
                         file.type.includes('image') ? '🖼️' : '📄'}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDocument(index)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Kaldır
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-800 font-semibold mb-1">
                💡 Hangi belgeleri yüklemelisiniz?
              </p>
              <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
                <li>Hastane raporu veya doktor notu (zorunlu)</li>
                <li>Teşhis belgesi</li>
                <li>Tedavi planı veya fatura</li>
                <li>Kimlik fotokopisi (opsiyonel)</li>
                <li>Diğer destekleyici belgeler</li>
              </ul>
            </div>
          </div>

          {/* Görsel Yükleme */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Kampanya Görseli
            </label>
            
            {/* Dosya Yükleme Alanı */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              {imagePreview ? (
                <div className="space-y-4">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="max-h-64 mx-auto rounded-lg object-cover"
                  />
                  <div className="flex gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null)
                        setImagePreview(null)
                      }}
                      className="px-4 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      Kaldır
                    </button>
                    <label className="px-4 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                      Değiştir
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer block">
                  <div className="space-y-2">
                    <div className="text-4xl">📸</div>
                    <p className="text-gray-600 font-medium">
                      Görsel Yüklemek İçin Tıklayın
                    </p>
                    <p className="text-xs text-gray-500">
                      veya sürükleyip bırakın
                    </p>
                    <p className="text-xs text-gray-400">
                      PNG, JPG, GIF (Max 5MB)
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            
            {/* Alternatif: URL ile */}
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">veya görsel URL'si girin:</p>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none text-sm"
                disabled={!!imageFile}
              />
            </div>
            
            <p className="text-xs text-gray-500 mt-2">
              💡 İpucu: Hasta ile ilgili pozitif bir görsel seçin
            </p>
          </div>

          {/* Hata Mesajı */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Uyarı */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800 font-semibold mb-2">
              ⚠️ Önemli Bilgiler:
            </p>
            <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
              <li>Bu bir testnet uygulamasıdır, gerçek para kullanılmaz</li>
              <li>Kampanya oluşturmak için Freighter cüzdanınızı bağlamalısınız</li>
              <li>Toplanan bağışlar doğrudan sizin cüzdan adresinize gelir</li>
              <li>Kampanya bilgileri blockchain üzerinde saklanır</li>
            </ul>
          </div>

          {/* Butonlar */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
              disabled={loading}
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Oluşturuluyor...
                </span>
              ) : (
                'Kampanya Oluştur'
              )}
            </button>
          </div>
        </form>
      </div>
      )}
    </div>
  )
}

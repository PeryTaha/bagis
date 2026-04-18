export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">🛡️ Güvenlik ve Şeffaflık</h1>
      
      <div className="space-y-6">
        {/* Blockchain Şeffaflığı */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            🔍 Blockchain Şeffaflığı
          </h2>
          <p className="text-gray-700 mb-4">
            MediDonate, Stellar blockchain teknolojisi kullanarak tam şeffaflık sağlar. 
            Tüm kampanyalar ve bağışlar blockchain'de kayıtlıdır ve herkes tarafından görülebilir.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Her kampanya sahibinin cüzdan adresi açıktır</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Tüm bağış işlemleri blockchain'de görülebilir</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Paranın nereye gittiği takip edilebilir</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>İşlemler değiştirilemez ve silineme</span>
            </li>
          </ul>
        </section>

        {/* Güvenli Bağış İpuçları */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            💡 Güvenli Bağış İpuçları
          </h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-1">1. Kampanya Sahibini Araştırın</h3>
              <p className="text-sm text-gray-600">
                Kampanya detay sayfasındaki "Blockchain'de İncele" linkine tıklayarak 
                kampanya sahibinin cüzdan geçmişini kontrol edin.
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-1">2. Kampanya Hikayesini Okuyun</h3>
              <p className="text-sm text-gray-600">
                Detaylı ve gerçekçi hikayeler genellikle daha güvenilirdir. 
                Belirsiz veya çok kısa açıklamalardan kaçının.
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-1">3. Şüpheli Durumları Bildirin</h3>
              <p className="text-sm text-gray-600">
                Şüpheli bir kampanya görürseniz, kampanya detay sayfasındaki 
                "Şüpheli Kampanya Bildir" butonunu kullanın.
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-semibold text-gray-800 mb-1">4. Küçük Miktarlarla Başlayın</h3>
              <p className="text-sm text-gray-600">
                İlk kez bağış yapıyorsanız, küçük bir miktarla başlayıp 
                kampanyayı takip edin.
              </p>
            </div>
          </div>
        </section>

        {/* Dolandırıcılık Önleme */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            🚫 Dolandırıcılık Nasıl Önlenir?
          </h2>
          <p className="text-gray-700 mb-4">
            Blockchain teknolojisi sayesinde dolandırıcılık riski minimize edilir:
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-sm font-semibold text-red-800 mb-2">
              Dolandırıcılar için caydırıcı faktörler:
            </p>
            <ul className="space-y-1 text-sm text-red-700">
              <li>• Cüzdan adresleri açık ve takip edilebilir</li>
              <li>• Tüm işlem geçmişi görünür</li>
              <li>• Kimlik blockchain'e bağlı</li>
              <li>• Topluluk raporlama sistemi</li>
              <li>• Yasal takip mümkün</li>
            </ul>
          </div>
        </section>

        {/* Blockchain Nasıl Kontrol Edilir */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            📖 Blockchain Nasıl Kontrol Edilir?
          </h2>
          <ol className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">1.</span>
              <div>
                <p className="font-semibold">Kampanya detay sayfasına gidin</p>
                <p className="text-sm text-gray-600">İlgilendiğiniz kampanyayı açın</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">2.</span>
              <div>
                <p className="font-semibold">"Şeffaflık Bilgileri" bölümünü bulun</p>
                <p className="text-sm text-gray-600">Sayfanın sağ tarafında yer alır</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">3.</span>
              <div>
                <p className="font-semibold">"Blockchain'de İncele" linkine tıklayın</p>
                <p className="text-sm text-gray-600">Stellar Explorer açılacak</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">4.</span>
              <div>
                <p className="font-semibold">İşlem geçmişini inceleyin</p>
                <p className="text-sm text-gray-600">Tüm gelen/giden ödemeleri görebilirsiniz</p>
              </div>
            </li>
          </ol>
        </section>

        {/* İletişim */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            📧 Şüpheli Durum Bildirimi
          </h2>
          <p className="text-gray-700 mb-4">
            Şüpheli bir kampanya veya dolandırıcılık girişimi tespit ederseniz, 
            lütfen bize bildirin:
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Email:</strong> security@stellarcare.com
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Bildirimde bulunurken:</strong>
            </p>
            <ul className="text-sm text-gray-600 mt-1 space-y-1 list-disc list-inside">
              <li>Kampanya ID'sini belirtin</li>
              <li>Şüphe sebebini açıklayın</li>
              <li>Varsa kanıt ekleyin</li>
            </ul>
          </div>
        </section>

        {/* Yasal Uyarı */}
        <section className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-3 text-yellow-800">
            ⚠️ Önemli Uyarı
          </h2>
          <p className="text-sm text-yellow-700">
            MediDonate bir testnet demo uygulamasıdır. Gerçek para kullanılmaz. 
            Production kullanımı için güvenlik denetimi, yasal uyumluluk ve 
            kullanıcı doğrulama sistemleri gereklidir.
          </p>
        </section>
      </div>
    </div>
  )
}

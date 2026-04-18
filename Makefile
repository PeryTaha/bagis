# StellarCare Makefile
# Kolay komutlar için

.PHONY: help install dev build start clean test deploy setup

# Varsayılan komut
help:
	@echo "StellarCare - Kullanılabilir Komutlar:"
	@echo ""
	@echo "  make install     - Tüm bağımlılıkları yükle"
	@echo "  make dev         - Development server başlat"
	@echo "  make build       - Production build al"
	@echo "  make start       - Production server başlat"
	@echo "  make clean       - Geçici dosyaları temizle"
	@echo "  make test        - Testleri çalıştır"
	@echo "  make setup       - Testnet hesabı oluştur"
	@echo "  make deploy      - Contract'ı deploy et"
	@echo ""

# Bağımlılıkları yükle
install:
	@echo "📦 Frontend bağımlılıkları yükleniyor..."
	cd frontend && npm install
	@echo "✅ Kurulum tamamlandı!"

# Development server
dev:
	@echo "🚀 Development server başlatılıyor..."
	@echo "📱 Tarayıcınızda açın: http://localhost:3000"
	cd frontend && npm run dev

# Production build
build:
	@echo "🏗️  Production build alınıyor..."
	cd frontend && npm run build
	@echo "✅ Build tamamlandı!"

# Production server
start:
	@echo "🚀 Production server başlatılıyor..."
	cd frontend && npm start

# Temizlik
clean:
	@echo "🧹 Temizlik yapılıyor..."
	cd frontend && rm -rf .next node_modules
	cd contract && cargo clean
	@echo "✅ Temizlik tamamlandı!"

# Contract build
build-contract:
	@echo "🦀 Smart contract build ediliyor..."
	cd contract && cargo build --target wasm32-unknown-unknown --release
	@echo "✅ Contract build tamamlandı!"

# Contract test
test:
	@echo "🧪 Contract testleri çalıştırılıyor..."
	cd contract && cargo test
	@echo "✅ Testler tamamlandı!"

# Testnet setup
setup:
	@echo "🌟 Testnet hesabı oluşturuluyor..."
	chmod +x scripts/setup-testnet.sh
	./scripts/setup-testnet.sh

# Contract deploy
deploy:
	@echo "🚀 Contract deploy ediliyor..."
	chmod +x scripts/deploy.sh
	./scripts/deploy.sh

# Hızlı başlangıç (tüm adımlar)
quickstart: install
	@echo "✅ Kurulum tamamlandı!"
	@echo ""
	@echo "Şimdi şunları yapın:"
	@echo "1. Freighter Wallet yükleyin: https://www.freighter.app/"
	@echo "2. Testnet'e geçin"
	@echo "3. Test XLM alın: https://laboratory.stellar.org/#account-creator?network=test"
	@echo "4. 'make dev' komutuyla başlatın"
	@echo ""

# Tüm projeyi sıfırdan kur ve başlat
fresh: clean install dev

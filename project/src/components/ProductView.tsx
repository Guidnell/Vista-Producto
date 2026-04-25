import { useState } from 'react';
import { Star, MapPin, Clock, Shield, ChevronDown, Flame, Leaf } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  ingredients: string[];
  nutritionalInfo: { label: string; value: string }[];
  allergens: string[];
  deliveryTime: string;
  spiceLevel?: number;
  coupons: { id: string; title: string; discount: string; code: string }[];
}

const ProductView = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>('description');

  const product: Product = {
    id: '1',
    name: 'Hamburguesa BBQ Artesanal',
    brand: 'The Gourmet Kitchen',
    price: 129,
    originalPrice: 159,
    rating: 4.7,
    reviewCount: 342,
    images: [
      'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2282532/pexels-photo-2282532.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    description:
      'Disfruta de nuestra Hamburguesa BBQ Artesanal, preparada con los mejores ingredientes. Carne 100% de res angus, pan brioche recién horneado, queso cheddar premium fundido y nuestra salsa BBQ casera que le da ese toque especial. Incluye una generosa porción de papas fritas crujientes.',
    features: [
      'Carne 100% de res Angus (180g)',
      'Pan brioche artesanal',
      'Queso cheddar premium',
      'Salsa BBQ casera',
      'Papas fritas incluidas (150g)',
      'Lechuga, tomate y cebolla caramelizada',
    ],
    ingredients: [
      'Carne de res',
      'Pan de trigo',
      'Queso cheddar',
      'Salsa BBQ (tomate, vinagre, especias)',
      'Lechuga',
      'Tomate',
      'Cebolla',
      'Papas',
      'Aceite vegetal',
    ],
    nutritionalInfo: [
      { label: 'Calorías', value: '780 kcal' },
      { label: 'Proteínas', value: '45g' },
      { label: 'Carbohidratos', value: '62g' },
      { label: 'Grasas', value: '38g' },
      { label: 'Sodio', value: '1240mg' },
    ],
    allergens: ['Gluten', 'Lácteos'],
    deliveryTime: '30-40 min',
    spiceLevel: 1,
    coupons: [
      { id: 'c1', title: 'Descuento bienvenida', discount: '$20 MXN', code: 'NUEVO20' },
      { id: 'c2', title: 'Compra 2 y ahorra', discount: '10% OFF', code: 'COMBO10' },
    ],
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-orange-600 font-semibold text-lg mb-3">{product.brand}</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-500">({product.reviewCount} reseñas)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-2">
            <div className="flex lg:flex-col gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-orange-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg overflow-hidden sticky top-6">
              <div className="aspect-square relative">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full font-semibold text-sm">
                    -{discount}%
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                  <span className="text-sm text-gray-600">MXN</span>
                </div>
                {product.originalPrice && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 line-through">${product.originalPrice} MXN</span>
                    <span className="text-sm text-red-600 font-medium">Ahorra ${product.originalPrice - product.price}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 mb-4">
                {product.coupons.map((coupon) => (
                  <div key={coupon.id} className="border border-orange-200 bg-orange-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-orange-700">{coupon.title}</span>
                      <span className="text-sm font-bold text-orange-600">{coupon.discount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <code className="text-xs bg-white px-2 py-1 rounded border border-orange-200 font-mono">
                        {coupon.code}
                      </code>
                      <button className="text-xs text-orange-600 hover:text-orange-700 font-medium">
                        Aplicar
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 text-sm mb-2">Características principales:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-orange-500 mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">Entrega en {product.deliveryTime}</span>
              </div>

              {product.spiceLevel && product.spiceLevel > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <Flame className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-700">Nivel de picante: </span>
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <Flame
                        key={i}
                        className={`w-4 h-4 ${i < product.spiceLevel! ? 'fill-red-500 text-red-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-6 space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-green-700 mb-2">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold text-sm">Compra segura</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Entrega a domicilio en {product.deliveryTime}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <Leaf className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Ingredientes frescos y de calidad</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Cantidad:</label>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-32">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full text-center py-2 border-x border-gray-300 focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors shadow-sm">
                Agregar al carrito
              </button>

              <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-md">
                Comprar ahora
              </button>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Precio total: <span className="font-bold text-gray-900">${product.price * quantity} MXN</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <button
              onClick={() => setExpandedSection(expandedSection === 'description' ? null : 'description')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">Descripción del producto</h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  expandedSection === 'description' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'description' && (
              <div className="px-6 pb-4">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200">
            <button
              onClick={() => setExpandedSection(expandedSection === 'ingredients' ? null : 'ingredients')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">Ingredientes</h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  expandedSection === 'ingredients' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'ingredients' && (
              <div className="px-6 pb-4">
                <p className="text-gray-700">{product.ingredients.join(', ')}</p>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200">
            <button
              onClick={() => setExpandedSection(expandedSection === 'nutrition' ? null : 'nutrition')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">Información nutricional</h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  expandedSection === 'nutrition' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'nutrition' && (
              <div className="px-6 pb-4">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {product.nutritionalInfo.map((info, index) => (
                    <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">{info.label}</p>
                      <p className="text-lg font-semibold text-gray-900">{info.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setExpandedSection(expandedSection === 'allergens' ? null : 'allergens')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">Advertencias alimentarias</h2>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  expandedSection === 'allergens' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSection === 'allergens' && (
              <div className="px-6 pb-4">
                <div className="flex items-center gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <Shield className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Contiene:</span> {product.allergens.join(', ')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;

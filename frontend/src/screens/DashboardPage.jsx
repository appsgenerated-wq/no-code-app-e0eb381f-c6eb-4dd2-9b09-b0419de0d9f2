import React, { useEffect, useState, useCallback } from 'react';
import config from '../constants.js';
import { PlusIcon, UserCircleIcon, ArrowRightOnRectangleIcon, PhotoIcon, CurrencyDollarIcon, TagIcon, ShoppingCartIcon, XMarkIcon } from '@heroicons/react/24/outline';

// Feature-Aware ImageUploader Component
const ImageUploader = ({ onFileSelect, preview }) => {
  const [dragActive, setDragActive] = useState(false);
  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-white'}`}
      onDragEnter={() => setDragActive(true)}
      onDragLeave={() => setDragActive(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); setDragActive(false); onFileSelect(e.dataTransfer.files[0]); }}
    >
      <input type="file" className="hidden" id="file-upload" accept="image/*" onChange={(e) => onFileSelect(e.target.files[0])} />
      {preview ? (
         <div className="relative inline-block">
            <img src={preview} alt="Preview" className="max-h-32 rounded-md" />
            <button onClick={() => onFileSelect(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">×</button>
         </div>
      ) : (
        <label htmlFor="file-upload" className="cursor-pointer">
          <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-600">Drag photo here or <span className="text-blue-600 font-semibold">click to upload</span></p>
        </label>
      )}
    </div>
  );
};

// Feature-Aware ChoiceSelector Component
const ChoiceSelector = ({ options, selected, onSelect, labels, colors }) => (
  <div className="flex flex-wrap gap-2">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onSelect(option)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-transform transform hover:scale-105 ${selected === option ? (colors[option] || 'bg-blue-600 text-white') : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
      >
        {labels[option] || option}
      </button>
    ))}
  </div>
);

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [pigs, setPigs] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('pigs');
  const [newPig, setNewPig] = useState({ name: '', status: 'Young', photo: null });
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '0.00', category: 'Pork', image: null });
  const [pigPreview, setPigPreview] = useState(null);
  const [productPreview, setProductPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const pigStatusOptions = ['Young', 'Adult', 'Sold'];
  const productCategoryOptions = ['Pork', 'Vegetable', 'Processed'];

  const handlePigPhoto = (file) => {
    setNewPig({ ...newPig, photo: file });
    if(file) setPigPreview(URL.createObjectURL(file));
    else setPigPreview(null);
  };

  const handleProductImage = (file) => {
    setNewProduct({ ...newProduct, image: file });
    if(file) setProductPreview(URL.createObjectURL(file));
    else setProductPreview(null);
  };

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [pigsResponse, productsResponse] = await Promise.all([
        manifest.from('Pig').find({ include: ['owner'], sort: { createdAt: 'desc' } }),
        manifest.from('FoodProduct').find({ include: ['seller'], sort: { createdAt: 'desc' } })
      ]);
      setPigs(pigsResponse.data || []);
      setProducts(productsResponse.data || []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [manifest]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreatePig = async (e) => {
    e.preventDefault();
    if (!newPig.name || !newPig.photo) return alert('Please provide a name and photo for the pig.');
    await manifest.from('Pig').create({ name: newPig.name, status: newPig.status, photo: newPig.photo, ownerId: user.id });
    setNewPig({ name: '', status: 'Young', photo: null });
    setPigPreview(null);
    loadData();
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) return alert('Please provide name, price, and image.');
    await manifest.from('FoodProduct').create({ ...newProduct, price: parseFloat(newProduct.price), sellerId: user.id });
    setNewProduct({ name: '', description: '', price: '0.00', category: 'Pork', image: null });
    setProductPreview(null);
    loadData();
  };

  const tabs = [
    { id: 'pigs', name: 'My Pigs' },
    { id: 'marketplace', name: 'Marketplace' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <UserCircleIcon className="h-10 w-10 text-gray-500" />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{user.name}</h1>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user.role === 'Administrator' && (
              <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center space-x-1">
                <span>Admin Panel</span>
              </a>
            )}
            <button onClick={onLogout} className="text-sm font-medium text-gray-600 hover:text-red-600 flex items-center space-x-1">
              <span>Logout</span>
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`${activeTab === tab.id ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'pigs' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center"><PlusIcon className="h-6 w-6 mr-2"/> Add a New Pig</h2>
              <form onSubmit={handleCreatePig} className="space-y-4">
                <div>
                  <label htmlFor="pig-name" className="block text-sm font-medium text-gray-700">Pig Name</label>
                  <input type="text" id="pig-name" value={newPig.name} onChange={e => setNewPig({...newPig, name: e.target.value})} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" placeholder="e.g. Newton" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <ChoiceSelector options={pigStatusOptions} selected={newPig.status} onSelect={status => setNewPig({...newPig, status})} labels={{}} colors={{'Young': 'bg-yellow-100 text-yellow-800', 'Adult': 'bg-green-100 text-green-800', 'Sold': 'bg-gray-400 text-white'}} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Photo</label>
                  <ImageUploader onFileSelect={handlePigPhoto} preview={pigPreview}/>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-semibold transition-colors">Add Pig</button>
              </form>
            </div>
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">My Herd</h2>
              {isLoading ? <p>Loading herd...</p> : (
                  pigs && pigs.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {pigs.filter(pig => pig.owner && pig.owner.id === user.id).map(pig => (
                      <div key={pig.id} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                        <img src={pig.photo.thumbnail} alt={pig.name} className="w-full h-40 object-cover"/>
                        <div className="p-4">
                          <h3 className="font-bold text-lg text-gray-800">{pig.name}</h3>
                          <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${pig.status === 'Young' ? 'bg-yellow-100 text-yellow-800' : pig.status === 'Adult' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}>{pig.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  ) : <p className="text-gray-500">You don't have any pigs yet. Add one!</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center"><PlusIcon className="h-6 w-6 mr-2"/> List a New Product</h2>
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div>
                  <label htmlFor="product-name" className="block text-sm font-medium text-gray-700">Product Name</label>
                  <input type="text" id="product-name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
                </div>
                 <div>
                  <label htmlFor="product-desc" className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea id="product-desc" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} rows="3" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"></textarea>
                </div>
                <div>
                  <label htmlFor="product-price" className="block text-sm font-medium text-gray-700">Price (USD)</label>
                   <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <CurrencyDollarIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input type="number" id="product-price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="block w-full pl-10 pr-4 py-2 border-gray-300 rounded-md" placeholder="0.00" step="0.01" required />
                   </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <ChoiceSelector options={productCategoryOptions} selected={newProduct.category} onSelect={cat => setNewProduct({...newProduct, category: cat})} labels={{}} colors={{'Pork': 'bg-pink-100 text-pink-800', 'Vegetable': 'bg-lime-100 text-lime-800', 'Processed': 'bg-indigo-100 text-indigo-800'}} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
                  <ImageUploader onFileSelect={handleProductImage} preview={productPreview}/>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-semibold transition-colors">List Product</button>
              </form>
            </div>
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Products</h2>
              {isLoading ? <p>Loading marketplace...</p> : (
                products && products.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {products.map(product => (
                      <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 flex flex-col">
                        <img src={product.image.thumbnail} alt={product.name} className="w-full h-48 object-cover"/>
                        <div className="p-4 flex flex-col flex-grow">
                          <div className="flex justify-between items-start">
                              <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                              <span className="text-lg font-bold text-green-600">${product.price.toFixed(2)}</span>
                          </div>
                          <p className="text-sm text-gray-500 mt-1 flex-grow">{product.description}</p>
                          <div className="text-xs text-gray-500 mt-2">Sold by: {product.seller ? product.seller.name : 'System'}</div>
                          <div className="mt-4 flex justify-between items-center">
                             <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded-full ${product.category === 'Pork' ? 'bg-pink-100 text-pink-800' : product.category === 'Vegetable' ? 'bg-lime-100 text-lime-800' : 'bg-indigo-100 text-indigo-800'}`}>{product.category}</span>
                             <button className="bg-blue-500 text-white px-3 py-1.5 rounded-md text-sm font-semibold hover:bg-blue-600 flex items-center space-x-1"><ShoppingCartIcon className="h-4 w-4"/><span>Buy</span></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  ) : <p className="text-gray-500">The marketplace is empty. List the first product!</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;

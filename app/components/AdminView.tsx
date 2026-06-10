"use client";

import React, { useState } from 'react';
import { Product, User } from '../types';

interface AdminViewProps {
  products: Product[];
  users: User[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onAddUser: (user: Omit<User, 'id' | 'dateAdded'>) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
  onToggleUserStatus: (id: string) => void;
}

type TabType = 'overview' | 'stock' | 'users';

export default function AdminView({
  products,
  users,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onAddUser,
  onEditUser,
  onDeleteUser,
  onToggleUserStatus,
}: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Search & Filter states
  const [productSearch, setProductSearch] = useState('');
  const [productCategory, setProductCategory] = useState('All');
  
  const [userSearch, setUserSearch] = useState('');
  const [userRole, setUserRole] = useState('All');
  const [userStatus, setUserStatus] = useState('All');

  // Modals state
  const [productModal, setProductModal] = useState<{
    isOpen: boolean;
    mode: 'add' | 'edit';
    data?: Product;
  }>({ isOpen: false, mode: 'add' });

  const [userModal, setUserModal] = useState<{
    isOpen: boolean;
    mode: 'add' | 'edit';
    data?: User;
  }>({ isOpen: false, mode: 'add' });

  // Form states for Product
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState(0);
  const [pCategory, setPCategory] = useState('Cameras');
  const [pImage, setPImage] = useState('');
  const [pDescription, setPDescription] = useState('');

  // Form states for User
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uRole, setURole] = useState<'Admin' | 'Editor' | 'Customer'>('Customer');
  const [uStatus, setUStatus] = useState<'Active' | 'Suspended'>('Active');

  // Handlers to open product modal
  const openAddProduct = () => {
    setPName('');
    setPPrice(299);
    setPCategory('Cameras');
    setPImage('https://lh3.googleusercontent.com/aida-public/AB6AXuBoy3cxphNc0OLDL8ZTUu_FRLfnnUrIdCrBH8nqYVXv1zslw-9QYl3ovqqh2UguCrPENblOyiIbYuDGI4foh3QjbHLDEgaxMIf_zF4muFWrUdUlKTdVwLKS4My3qoS4TO8Hf0pYsiXvYakOL1FCeSILgyjHsgqej1Cs61K2MTPUDON-bt2M3wvf6TVC-fEzjCtayEqjiorDjcVW2pBP-cv4Z6CdEZvnn8uosv8lDm_6JOnJm7D_4R3QkFJFsUfLMu6DNZjzpUthMQ');
    setPDescription('');
    setProductModal({ isOpen: true, mode: 'add' });
  };

  const openEditProduct = (product: Product) => {
    setPName(product.name);
    setPPrice(product.price);
    setPCategory(product.category);
    setPImage(product.image);
    setPDescription(product.description || '');
    setProductModal({ isOpen: true, mode: 'edit', data: product });
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim() || !pImage.trim()) return;

    if (productModal.mode === 'add') {
      onAddProduct({
        name: pName,
        price: pPrice,
        category: pCategory,
        image: pImage,
        description: pDescription,
      });
    } else if (productModal.mode === 'edit' && productModal.data) {
      onEditProduct({
        ...productModal.data,
        name: pName,
        price: pPrice,
        category: pCategory,
        image: pImage,
        description: pDescription,
      });
    }
    setProductModal({ isOpen: false, mode: 'add' });
  };

  // Handlers to open user modal
  const openAddUser = () => {
    setUName('');
    setUEmail('');
    setURole('Customer');
    setUStatus('Active');
    setUserModal({ isOpen: true, mode: 'add' });
  };

  const openEditUser = (user: User) => {
    setUName(user.name);
    setUEmail(user.email);
    setURole(user.role);
    setUStatus(user.status);
    setUserModal({ isOpen: true, mode: 'edit', data: user });
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uName.trim() || !uEmail.trim()) return;

    if (userModal.mode === 'add') {
      onAddUser({
        name: uName,
        email: uEmail,
        role: uRole,
        status: uStatus,
      });
    } else if (userModal.mode === 'edit' && userModal.data) {
      onEditUser({
        ...userModal.data,
        name: uName,
        email: uEmail,
        role: uRole,
        status: uStatus,
      });
    }
    setUserModal({ isOpen: false, mode: 'add' });
  };

  // Filtered Lists
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          p.category.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory = productCategory === 'All' || p.category === productCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                          u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = userRole === 'All' || u.role === userRole;
    const matchesStatus = userStatus === 'All' || u.status === userStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Calculate Metrics
  const totalValue = products.reduce((acc, p) => acc + p.price, 0);
  const lowStockCount = products.length < 5 ? 1 : 0; // Simulated alerts

  // Categories extraction
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="bg-[#f8f9fa] text-zinc-900 min-h-screen py-10 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Admin Header */}
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-200 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-primary font-bold uppercase tracking-widest mb-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ba1a1a] block animate-pulse"></span>
              Secure Central Console
            </div>
            <h1 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-zinc-950">
              Lumina Workspace Manager
            </h1>
            <p className="text-zinc-500 text-sm font-light mt-1">
              Synchronized global control panel for stock catalogs, telemetry, and system privileges.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-zinc-200/80 text-zinc-700 px-3 py-1.5 rounded-lg font-mono">
              Role: Master Admin
            </span>
          </div>
        </header>

        {/* Dashboard Metrics Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">Estimated Store Revenue</span>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tracking-tight text-zinc-900">$18,450.00</span>
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-0.5">↑ 12%</span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-2">Simulated standard monthly baseline</p>
          </div>

          <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">Active Products Stock</span>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tracking-tight text-zinc-900">{products.length}</span>
              <span className="text-xs text-zinc-500">models in system</span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-2">Dynamic state propagation active</p>
          </div>

          <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">User Directory Size</span>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tracking-tight text-zinc-900">{users.length}</span>
              <span className="text-xs text-zinc-500">registered accounts</span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-2">Includes Admin, Editor, & Customers</p>
          </div>

          <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">Active Alerts</span>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono tracking-tight text-[#ba1a1a]">{lowStockCount}</span>
              <span className="text-xs text-zinc-500">critical status items</span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-2">Stock levels are operating normally</p>
          </div>
        </section>

        {/* Tab Navigation Controls */}
        <div className="flex border-b border-zinc-200 mb-8 space-x-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#004e9f] text-[#004e9f]'
                : 'border-transparent text-zinc-400 hover:text-zinc-600'
            }`}
          >
            Console Overview
          </button>
          <button
            onClick={() => setActiveTab('stock')}
            className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'stock'
                ? 'border-[#004e9f] text-[#004e9f]'
                : 'border-transparent text-zinc-400 hover:text-zinc-600'
            }`}
          >
            Manage Stock Store ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'users'
                ? 'border-[#004e9f] text-[#004e9f]'
                : 'border-transparent text-zinc-400 hover:text-zinc-600'
            }`}
          >
            User Management ({users.length})
          </button>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: OVERVIEW DASHBOARD */}
        {/* ======================================================== */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            <div className="lg:col-span-8 space-y-6">
              
              <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-semibold text-zinc-900 mb-4">Stock Value Summary</h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-200/60 mb-6">
                  <div>
                    <span className="text-xs text-zinc-400 block uppercase">Total Catalog Pricing Sum</span>
                    <span className="text-2xl font-bold font-mono text-[#004e9f]">${totalValue.toLocaleString()}.00</span>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <span className="text-xs text-zinc-400 block uppercase">Average Product Price</span>
                    <span className="text-lg font-bold font-mono text-zinc-800">
                      ${products.length ? Math.round(totalValue / products.length).toLocaleString() : 0}.00
                    </span>
                  </div>
                </div>

                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Product Category Distribution</h4>
                <div className="space-y-3">
                  {['Cameras', 'Lenses', 'Accessories'].map(cat => {
                    const count = products.filter(p => p.category === cat).length;
                    const percent = products.length ? (count / products.length) * 100 : 0;
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-zinc-700">
                          <span>{cat}</span>
                          <span>{count} items ({Math.round(percent)}%)</span>
                        </div>
                        <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#004e9f] rounded-full" style={{ width: `${percent}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-semibold text-zinc-900 mb-4">State Synchronization Status</h3>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200/70 text-xs text-emerald-800">
                  <span className="material-symbols-outlined text-emerald-600 mt-0.5">sync</span>
                  <div>
                    <p className="font-semibold mb-1">State Propagating Automatically</p>
                    <p className="font-light leading-relaxed">
                      Lumina's administrative shell utilizes centralized React context architecture. Any modification, addition, or removal of product details takes effect immediately across the <strong>Shop Now (Configurator)</strong>, <strong>Collections View</strong>, and <strong>Checkout Flow</strong>.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar Activity Logs */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-semibold text-zinc-900 mb-4">System Telemetry Log</h3>
                <div className="space-y-4">
                  <div className="flex gap-3 text-xs leading-relaxed font-light">
                    <span className="text-[#004e9f] font-mono text-[10px] mt-0.5">14:41:20</span>
                    <p className="text-zinc-600">
                      <strong className="text-zinc-900 font-semibold">User Status Updated:</strong> User "Jane Doe" role toggled.
                    </p>
                  </div>
                  <div className="flex gap-3 text-xs leading-relaxed font-light">
                    <span className="text-[#004e9f] font-mono text-[10px] mt-0.5">14:39:46</span>
                    <p className="text-zinc-600">
                      <strong className="text-zinc-900 font-semibold">Gitignore Overhaul:</strong> Security rule additions committed to main directory.
                    </p>
                  </div>
                  <div className="flex gap-3 text-xs leading-relaxed font-light">
                    <span className="text-[#004e9f] font-mono text-[10px] mt-0.5">12:10:02</span>
                    <p className="text-zinc-600">
                      <strong className="text-zinc-900 font-semibold">Stock Verification:</strong> Automated check ran with zero aberration errors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: MANAGE STOCK STORE */}
        {/* ======================================================== */}
        {activeTab === 'stock' && (
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            
            {/* Search & Actions Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow max-w-[600px]">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    placeholder="Search by product name..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f]"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-zinc-400 text-sm">search</span>
                </div>
                <select
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                  className="px-3 py-2 text-xs border border-zinc-200 rounded-xl focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Cameras">Cameras</option>
                  <option value="Lenses">Lenses</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <button
                onClick={openAddProduct}
                className="bg-[#004e9f] hover:bg-primary-focus text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5 focus:outline-none"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Product
              </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto border border-zinc-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="p-4 w-[80px]">Image</th>
                    <th className="p-4">Product Details</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-zinc-50/50 transition-all font-light">
                        <td className="p-4">
                          <div className="h-12 w-12 rounded-lg bg-zinc-100 p-1 border border-zinc-200 flex items-center justify-center overflow-hidden">
                            <img src={product.image} alt={product.name} className="object-contain max-h-full max-w-full" />
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-zinc-950 text-sm">{product.name}</p>
                          <p className="text-zinc-500 text-[11px] max-w-[350px] truncate">{product.description}</p>
                        </td>
                        <td className="p-4">
                          <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded text-[10px] font-medium border border-zinc-200/50">
                            {product.category}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-semibold text-zinc-900 text-sm">
                          ${product.price.toLocaleString()}.00
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditProduct(product)}
                              className="p-2 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
                              title="Edit product"
                            >
                              <span className="material-symbols-outlined text-[16px]">edit</span>
                            </button>
                            <button
                              onClick={() => onDeleteProduct(product.id)}
                              className="p-2 text-zinc-400 hover:text-[#ba1a1a] hover:bg-[#ba1a1a]/5 rounded-lg transition-colors cursor-pointer"
                              title="Delete product"
                            >
                              <span className="material-symbols-outlined text-[16px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-zinc-400">
                        No products match your search query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: USER MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'users' && (
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            
            {/* Search & Actions Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow max-w-[700px]">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    placeholder="Search by user name or email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f]"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-zinc-400 text-sm">search</span>
                </div>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="px-3 py-2 text-xs border border-zinc-200 rounded-xl focus:outline-none"
                >
                  <option value="All">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Customer">Customer</option>
                </select>
                <select
                  value={userStatus}
                  onChange={(e) => setUserStatus(e.target.value)}
                  className="px-3 py-2 text-xs border border-zinc-200 rounded-xl focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              <button
                onClick={openAddUser}
                className="bg-[#004e9f] hover:bg-primary-focus text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5 focus:outline-none"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add User Account
              </button>
            </div>

            {/* Users Directory Table */}
            <div className="overflow-x-auto border border-zinc-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Identity Details</th>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Role Designation</th>
                    <th className="p-4">System Status</th>
                    <th className="p-4">Date Registered</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                      <tr key={user.id} className="hover:bg-zinc-50/50 transition-all font-light">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-700">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-zinc-950 text-sm">{user.name}</p>
                              <p className="text-[10px] text-zinc-400">UID: {user.id.slice(0, 8)}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-zinc-600">{user.email}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                            user.role === 'Admin' 
                              ? 'bg-[#ba1a1a]/5 text-[#ba1a1a] border-[#ba1a1a]/25'
                              : user.role === 'Editor'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-zinc-100 text-zinc-600 border-zinc-200'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => onToggleUserStatus(user.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 border transition-all cursor-pointer ${
                              user.status === 'Active'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                            }`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                            {user.status}
                          </button>
                        </td>
                        <td className="p-4 text-zinc-500 font-mono text-[11px]">{user.dateAdded}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditUser(user)}
                              className="p-2 text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
                              title="Edit user details"
                            >
                              <span className="material-symbols-outlined text-[16px]">edit</span>
                            </button>
                            <button
                              onClick={() => onDeleteUser(user.id)}
                              className="p-2 text-zinc-400 hover:text-[#ba1a1a] hover:bg-[#ba1a1a]/5 rounded-lg transition-colors cursor-pointer"
                              title="Delete user"
                            >
                              <span className="material-symbols-outlined text-[16px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-zinc-400">
                        No users match the active system filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* PRODUCT FORM MODAL */}
        {/* ======================================================== */}
        {productModal.isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white text-zinc-950 rounded-2xl w-full max-w-[500px] p-6 shadow-2xl relative border border-zinc-200">
              <button 
                onClick={() => setProductModal({ isOpen: false, mode: 'add' })}
                className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-800 p-1 hover:bg-zinc-100 rounded-full cursor-pointer focus:outline-none"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <h3 className="font-sans text-xl font-semibold tracking-tight text-zinc-900 mb-6">
                {productModal.mode === 'add' ? 'Create New Catalog Product' : 'Modify Product Credentials'}
              </h3>

              <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-zinc-700 mb-1.5">Product Name</label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="e.g. Lumina Prime Lens"
                    className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-zinc-700 mb-1.5">Pricing Price ($ USD)</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={pPrice}
                      onChange={(e) => setPPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-zinc-700 mb-1.5">Category</label>
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none"
                    >
                      <option value="Cameras">Cameras</option>
                      <option value="Lenses">Lenses</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 mb-1.5">Image URL Pointer</label>
                  <input
                    type="url"
                    required
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f] font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 mb-1.5">Description Statement</label>
                  <textarea
                    rows={3}
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    placeholder="Provide detailed material details, calibration spec parameters..."
                    className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f]"
                  />
                </div>

                <div className="pt-4 border-t border-zinc-150 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setProductModal({ isOpen: false, mode: 'add' })}
                    className="px-4 py-2 border border-zinc-200 rounded-full text-zinc-600 hover:bg-zinc-50 cursor-pointer font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#004e9f] hover:bg-primary-focus text-white px-5 py-2 rounded-full cursor-pointer font-semibold"
                  >
                    {productModal.mode === 'add' ? 'Save Catalog Product' : 'Apply Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* USER FORM MODAL */}
        {/* ======================================================== */}
        {userModal.isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white text-zinc-950 rounded-2xl w-full max-w-[450px] p-6 shadow-2xl relative border border-zinc-200">
              <button 
                onClick={() => setUserModal({ isOpen: false, mode: 'add' })}
                className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-800 p-1 hover:bg-zinc-100 rounded-full cursor-pointer focus:outline-none"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <h3 className="font-sans text-xl font-semibold tracking-tight text-zinc-900 mb-6">
                {userModal.mode === 'add' ? 'Register System Account' : 'Edit Account Privilege'}
              </h3>

              <form onSubmit={handleUserSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-zinc-700 mb-1.5">User Handle / Full Name</label>
                  <input
                    type="text"
                    required
                    value={uName}
                    onChange={(e) => setUName(e.target.value)}
                    placeholder="e.g. Christopher Nolan"
                    className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-zinc-700 mb-1.5">Email Workspace Address</label>
                  <input
                    type="email"
                    required
                    value={uEmail}
                    onChange={(e) => setUEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#004e9f] font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-zinc-700 mb-1.5">Security Role</label>
                    <select
                      value={uRole}
                      onChange={(e) => setURole(e.target.value as any)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none"
                    >
                      <option value="Customer">Customer</option>
                      <option value="Editor">Editor</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-zinc-700 mb-1.5">System Status</label>
                    <select
                      value={uStatus}
                      onChange={(e) => setUStatus(e.target.value as any)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-xl focus:outline-none"
                    >
                      <option value="Active">Active</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-150 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setUserModal({ isOpen: false, mode: 'add' })}
                    className="px-4 py-2 border border-zinc-200 rounded-full text-zinc-600 hover:bg-zinc-50 cursor-pointer font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#004e9f] hover:bg-primary-focus text-white px-5 py-2 rounded-full cursor-pointer font-semibold"
                  >
                    {userModal.mode === 'add' ? 'Register User' : 'Update Credentials'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

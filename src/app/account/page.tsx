'use client';

import React, { useState } from 'react';
import { User, ShoppingBag, Heart, MapPin, CreditCard, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { items: cartItems, total: cartTotal } = useCart();
  const { items: wishlistItems } = useWishlist();

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'payments', label: 'Payment Methods', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 2999,
      items: [
        { name: 'Elegant Silk Saree', quantity: 1, price: 2999 }
      ]
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'Shipped',
      total: 1299,
      items: [
        { name: 'Designer Kurti Set', quantity: 1, price: 1299 }
      ]
    }
  ];

  const addresses = [
    {
      id: '1',
      name: 'Priya Sharma',
      address: '123, MG Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      phone: '+91 98765 43210',
      isDefault: true
    },
    {
      id: '2',
      name: 'Priya Sharma',
      address: '456, Park Street, Salt Lake',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700064',
      phone: '+91 98765 43210',
      isDefault: false
    }
  ];

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <span className="text-2xl text-white">P</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Priya Sharma</h2>
          <p className="text-muted-foreground">priya.sharma@email.com</p>
          <p className="text-sm text-muted-foreground">Member since January 2024</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-background border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-2">Total Orders</h3>
          <p className="text-2xl font-bold text-primary">12</p>
        </div>
        <div className="bg-background border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-2">Wishlist Items</h3>
          <p className="text-2xl font-bold text-primary">{wishlistItems.length}</p>
        </div>
        <div className="bg-background border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-2">Total Spent</h3>
          <p className="text-2xl font-bold text-primary">₹24,567</p>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="bg-background border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-foreground">Order #{order.id}</h3>
              <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-foreground">₹{order.total}</p>
              <span className={`px-2 py-1 rounded-full text-xs ${
                order.status === 'Delivered' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {order.status}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" size="sm">Track Order</Button>
            <Button variant="outline" size="sm">Reorder</Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderWishlist = () => (
    <div className="space-y-4">
      {wishlistItems.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Your wishlist is empty</h3>
          <p className="text-muted-foreground mb-6">Save items you love for later</p>
          <Button>Start Shopping</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">{item.image}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">₹{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderAddresses = () => (
    <div className="space-y-4">
      {addresses.map((address) => (
        <div key={address.id} className="bg-background border border-border rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-foreground">{address.name}</h3>
                {address.isDefault && (
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                    Default
                  </span>
                )}
              </div>
              <p className="text-muted-foreground">{address.address}</p>
              <p className="text-muted-foreground">{address.city}, {address.state} - {address.pincode}</p>
              <p className="text-muted-foreground">{address.phone}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Edit</Button>
              {!address.isDefault && (
                <Button variant="outline" size="sm">Delete</Button>
              )}
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline">Add New Address</Button>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-4">
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div>
              <p className="font-medium text-foreground">**** **** **** 1234</p>
              <p className="text-sm text-muted-foreground">Expires 12/25</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Edit</Button>
            <Button variant="outline" size="sm">Remove</Button>
          </div>
        </div>
      </div>
      <Button variant="outline">Add New Payment Method</Button>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="bg-background border border-border rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-4">Account Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value="priya.sharma@email.com"
              className="w-full px-3 py-2 border border-border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
            <input
              type="tel"
              value="+91 98765 43210"
              className="w-full px-3 py-2 border border-border rounded-lg"
            />
          </div>
          <Button>Save Changes</Button>
        </div>
      </div>

      <div className="bg-background border border-border rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-4">Password</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-border rounded-lg"
            />
          </div>
          <Button>Update Password</Button>
        </div>
      </div>

      <div className="bg-background border border-border rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-4">Danger Zone</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">Delete Account</p>
            <p className="text-sm text-muted-foreground">This action cannot be undone</p>
          </div>
          <Button variant="destructive">Delete Account</Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfile();
      case 'orders':
        return renderOrders();
      case 'wishlist':
        return renderWishlist();
      case 'addresses':
        return renderAddresses();
      case 'payments':
        return renderPayments();
      case 'settings':
        return renderSettings();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80">
            <div className="bg-background border border-border rounded-lg p-6">
              <h1 className="text-2xl font-bold text-foreground mb-6">My Account</h1>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    <tab.icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-background border border-border rounded-lg p-6">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Heart,
  Info,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
} from 'lucide-react';
import {
  addPreviewAddress,
  clearLocalSessionState,
  removePreviewAddress,
  setDefaultAddress,
  updatePreviewProfile,
} from '../../features/auth/authSlice';
import { selectWishlistIds } from '../../features/wishlist/wishlistSlice';
import { addToast } from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Order History', icon: Package },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AccountPage() {
  const dispatch = useDispatch();
  const { profile, addresses, orders } = useSelector((state) => state.auth);
  const wishlistCount = useSelector(selectWishlistIds).length;

  const [activeTab, setActiveTab] = useState('profile');
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState(profile);
  const [newAddress, setNewAddress] = useState({
    label: '',
    line1: '',
    city: '',
    postalCode: '',
    country: 'France',
  });
  const [addingAddress, setAddingAddress] = useState(false);
  const [preferences, setPreferences] = useState({
    newsletter: true,
    smsConcierge: false,
    currency: 'USD ($)',
  });

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0] || null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    dispatch(updatePreviewProfile(profileForm));
    setEditingProfile(false);
    dispatch(
      addToast({
        title: 'Profile Updated (Preview)',
        description: 'Changes saved to local preview state.',
      })
    );
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.label || !newAddress.line1 || !newAddress.city) return;
    dispatch(
      addPreviewAddress({
        ...newAddress,
        recipient: profile.fullName,
        isDefault: addresses.length === 0,
      })
    );
    setNewAddress({
      label: '',
      line1: '',
      city: '',
      postalCode: '',
      country: 'France',
    });
    setAddingAddress(false);
    dispatch(
      addToast({
        title: 'Address Saved',
        description: `${newAddress.label} added to your address book.`,
      })
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      <div className="pb-8 border-b border-[#171717]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#B49A70]">
            {profile.tier}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-2">
            {profile.fullName}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#171717]/20 text-xs tracking-[0.14em] uppercase hover:border-[#171717] transition-colors"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
          <Link
            to="/login"
            onClick={() => {
              dispatch(clearLocalSessionState());
              dispatch(
                addToast({
                  title: 'Signed Out',
                  description: 'Local session cleared.',
                  tone: 'info',
                })
              );
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.14em] uppercase hover:bg-[#2B2B2B] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </Link>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white border border-[#B49A70]/45 flex items-start gap-3 text-xs text-[#59554F]">
        <Info className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
        <span>
          Client Dashboard UI Preview. Connect Supabase Auth and Express API routes
          to sync live client records, saved addresses, and order history.
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 bg-white border border-[#171717]/10 divide-y divide-[#171717]/10">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full px-5 py-4 flex items-center gap-3 text-xs tracking-[0.16em] uppercase text-left transition-colors ${
                  active
                    ? 'bg-[#171717] text-[#F5F2EB]'
                    : 'text-[#59554F] hover:text-[#171717] hover:bg-[#F5F2EB]/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content Panel */}
        <div className="lg:col-span-9 bg-white border border-[#171717]/10 p-6 sm:p-10">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#171717]/10">
                <h2 className="font-serif text-3xl">Profile Information</h2>
                <button
                  type="button"
                  onClick={() => setEditingProfile((prev) => !prev)}
                  className="px-4 py-2 border border-[#171717]/25 text-xs tracking-[0.14em] uppercase hover:border-[#171717]"
                >
                  {editingProfile ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              {editingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-5 max-w-xl">
                  <div>
                    <label className="block text-xs tracking-[0.14em] uppercase text-[#77736D] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.fullName}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.14em] uppercase text-[#77736D] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.14em] uppercase text-[#77736D] mb-2">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase"
                  >
                    Save Changes
                  </button>
                </form>
              ) : (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Full Name
                    </dt>
                    <dd className="mt-1 font-medium">{profile.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Email Address
                    </dt>
                    <dd className="mt-1 font-medium">{profile.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Telephone
                    </dt>
                    <dd className="mt-1 font-medium tabular-nums">{profile.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Preferred Salon
                    </dt>
                    <dd className="mt-1 font-medium">{profile.preferredSalon}</dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-8">
              <h2 className="font-serif text-3xl pb-4 border-b border-[#171717]/10">
                Order History
              </h2>

              <div className="space-y-4">
                {orders.map((order) => {
                  const active = selectedOrder?.id === order.id;
                  return (
                    <div
                      key={order.id}
                      className={`border p-5 transition-colors ${
                        active ? 'border-[#171717] bg-[#F5F2EB]/60' : 'border-[#171717]/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="font-serif text-xl">{order.id}</p>
                          <p className="text-xs text-[#77736D] mt-0.5">
                            {order.date} · {order.status}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-base font-medium tabular-nums">
                            {formatPrice(order.total)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedOrderId(active ? null : order.id)
                            }
                            className="px-3.5 py-2 border border-[#171717]/25 text-xs tracking-[0.14em] uppercase hover:border-[#171717]"
                          >
                            {active ? 'Hide Details' : 'Order Details'}
                          </button>
                        </div>
                      </div>

                      {active && (
                        <div className="mt-5 pt-5 border-t border-[#171717]/10 space-y-4">
                          <div className="flex flex-wrap justify-between gap-2 text-xs text-[#59554F]">
                            <span>Courier: {order.shippingMethod}</span>
                            <span className="tabular-nums">
                              Waybill: {order.trackingCode}
                            </span>
                          </div>
                          <ul className="space-y-3">
                            {order.items.map((item) => (
                              <li
                                key={`${order.id}-${item.productId}`}
                                className="flex items-center gap-4"
                              >
                                <div className="w-14 h-16 bg-[#EAE4D7] overflow-hidden shrink-0">
                                  <LuxuryImage
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <Link
                                    to={`/product/${item.productId}`}
                                    className="font-serif text-base hover:text-[#B49A70]"
                                  >
                                    {item.name}
                                  </Link>
                                  <p className="text-xs text-[#77736D]">
                                    {item.color} · {item.size} · Qty {item.quantity}
                                  </p>
                                </div>
                                <span className="text-sm tabular-nums">
                                  {formatPrice(item.price)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#171717]/10">
                <h2 className="font-serif text-3xl">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={() => setAddingAddress((prev) => !prev)}
                  className="px-4 py-2 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.14em] uppercase"
                >
                  {addingAddress ? 'Close' : 'Add Address'}
                </button>
              </div>

              {addingAddress && (
                <form
                  onSubmit={handleAddAddress}
                  className="p-5 bg-[#F5F2EB] border border-[#171717]/15 grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Label (e.g. Geneva Residence)"
                    value={newAddress.label}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, label: e.target.value })
                    }
                    className="px-4 py-3 bg-white border border-[#171717]/20 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street Address"
                    value={newAddress.line1}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, line1: e.target.value })
                    }
                    className="px-4 py-3 bg-white border border-[#171717]/20 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={newAddress.city}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, city: e.target.value })
                    }
                    className="px-4 py-3 bg-white border border-[#171717]/20 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    value={newAddress.postalCode}
                    onChange={(e) =>
                      setNewAddress({ ...newAddress, postalCode: e.target.value })
                    }
                    className="px-4 py-3 bg-white border border-[#171717]/20 text-sm"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.16em] uppercase"
                  >
                    Save Address
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-5 border border-[#171717]/15 space-y-2 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl">{addr.label}</span>
                      {addr.isDefault && (
                        <span className="text-[11px] tracking-[0.14em] uppercase text-[#B49A70]">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-[#59554F]">{addr.recipient}</p>
                    <p className="text-[#59554F]">{addr.line1}</p>
                    <p className="text-[#59554F]">
                      {addr.city} {addr.postalCode}, {addr.country}
                    </p>
                    <div className="pt-3 flex gap-4 text-xs">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => dispatch(setDefaultAddress(addr.id))}
                          className="underline underline-offset-4 hover:text-[#B49A70]"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => dispatch(removePreviewAddress(addr.id))}
                        className="text-[#77736D] hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-xl">
              <h2 className="font-serif text-3xl pb-4 border-b border-[#171717]/10">
                Account Settings
              </h2>
              <div className="space-y-4 text-sm">
                <label className="flex items-center justify-between p-4 border border-[#171717]/15 cursor-pointer">
                  <div>
                    <p className="font-medium">Seasonal Editorial Dispatches</p>
                    <p className="text-xs text-[#77736D]">
                      Receive lookbooks and numbered release invitations
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.newsletter}
                    onChange={(e) =>
                      setPreferences({ ...preferences, newsletter: e.target.checked })
                    }
                    className="accent-[#171717]"
                  />
                </label>

                <label className="flex items-center justify-between p-4 border border-[#171717]/15 cursor-pointer">
                  <div>
                    <p className="font-medium">Private Salon SMS Alerts</p>
                    <p className="text-xs text-[#77736D]">
                      Delivery courier arrival and fitting reminders
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.smsConcierge}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        smsConcierge: e.target.checked,
                      })
                    }
                    className="accent-[#171717]"
                  />
                </label>

                <div className="p-4 border border-[#171717]/15 flex items-center justify-between">
                  <div>
                    <p className="font-medium">Display Currency</p>
                    <p className="text-xs text-[#77736D]">Preferred boutique ledger</p>
                  </div>
                  <select
                    value={preferences.currency}
                    onChange={(e) =>
                      setPreferences({ ...preferences, currency: e.target.value })
                    }
                    className="px-3 py-2 bg-[#F5F2EB] border border-[#171717]/20 text-xs"
                  >
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>CHF (Fr)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

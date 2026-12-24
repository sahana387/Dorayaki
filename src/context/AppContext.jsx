import { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_DONATIONS } from '../data/donations';
import { INITIAL_NGO_CLAIMS, INITIAL_VOLUNTEER_TASKS } from '../data/dashboardData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [donations, setDonations] = useState(INITIAL_DONATIONS);
  const [ngoClaims, setNgoClaims] = useState(INITIAL_NGO_CLAIMS);
  const [volunteerTasks, setVolunteerTasks] = useState(INITIAL_VOLUNTEER_TASKS);
  const [user, setUser] = useState(null); // { name, email, organisation, role: 'donor' | 'ngo' | 'volunteer' }
  const [previewRole, setPreviewRole] = useState('donor');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((current) => (current ? null : current));
    }, 3400);
  }, []);

  const signIn = useCallback(
    (userData) => {
      setUser(userData);
      setPreviewRole(userData.role || 'donor');
      showToast(`Signed in as ${userData.name} (${userData.role.toUpperCase()} preview)`);
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    setUser(null);
    showToast('Signed out of preview session');
  }, [showToast]);

  const claimDonation = useCallback(
    (donationId, claimerName) => {
      const target = donations.find((d) => d.id === donationId);
      if (!target || target.status === 'Claimed') return;

      setDonations((prev) =>
        prev.map((d) =>
          d.id === donationId ? { ...d, status: 'Claimed', urgent: false } : d
        )
      );

      const newClaim = {
        id: `CLM-${Math.floor(200 + Math.random() * 800)}`,
        donationId: target.id,
        foodName: target.name,
        donorName: target.donorName,
        quantity: target.quantity,
        pickupWindow: target.pickupDeadline,
        volunteer: 'Pending volunteer match',
        status: 'Reserved',
        claimedBy: claimerName || user?.organisation || 'Asha Community Kitchen (Demo NGO)',
      };

      setNgoClaims((prev) => [newClaim, ...prev]);
      showToast(`Reserved "${target.name}" for pickup.`);
    },
    [donations, user, showToast]
  );

  const addDonation = useCallback(
    (newListing) => {
      const id = `DRY-${Math.floor(130 + Math.random() * 800)}`;
      const entry = {
        id,
        name: newListing.name.trim(),
        description: newListing.description.trim(),
        category: newListing.category,
        dietary: newListing.dietary,
        quantity: newListing.quantity.trim(),
        servingsCount: Number(newListing.servingsCount) || 20,
        donorName: newListing.donorName.trim() || user?.organisation || 'Community Kitchen Partner',
        donorType: 'Partner Kitchen',
        location: newListing.location.trim(),
        distance: '0.8 km away',
        pickupDeadline: newListing.pickupDeadline.trim(),
        status: newListing.urgent ? 'Urgent Pickup' : 'Available Now',
        urgent: Boolean(newListing.urgent),
        image: '/images/food-bento.jpg',
        packaging: newListing.packaging?.trim() || 'Clean food-grade containers',
        allergens: newListing.allergens?.trim() || 'Check with donor at pickup',
      };

      setDonations((prev) => [entry, ...prev]);
      showToast(`Listed "${entry.name}" (${entry.id}) in Explore Donations.`);
      return entry;
    },
    [user, showToast]
  );

  const toggleDonationStatus = useCallback(
    (donationId) => {
      setDonations((prev) =>
        prev.map((d) => {
          if (d.id !== donationId) return d;
          const nextStatus = d.status === 'Claimed' ? 'Available Now' : 'Claimed';
          return { ...d, status: nextStatus };
        })
      );
      showToast('Updated listing status.');
    },
    [showToast]
  );

  const updateTaskStatus = useCallback(
    (taskId, nextStatus) => {
      setVolunteerTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
      );
      showToast(`Pickup task ${taskId} marked as ${nextStatus}.`);
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        donations,
        ngoClaims,
        volunteerTasks,
        user,
        previewRole,
        setPreviewRole,
        isShareModalOpen,
        setIsShareModalOpen,
        toast,
        showToast,
        signIn,
        signOut,
        claimDonation,
        addDonation,
        toggleDonationStatus,
        updateTaskStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

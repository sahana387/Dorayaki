import { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_DONATIONS } from '../data/donations';
import { INITIAL_NGO_CLAIMS, INITIAL_VOLUNTEER_TASKS } from '../data/dashboardData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [donations, setDonations] = useState(INITIAL_DONATIONS);
  const [ngoClaims, setNgoClaims] = useState(INITIAL_NGO_CLAIMS);
  const [volunteerTasks, setVolunteerTasks] = useState(INITIAL_VOLUNTEER_TASKS);
  const [user, setUser] = useState(null);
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
      if (!target || target.status === 'Claimed' || target.status === 'Completed') return;

      setDonations((prev) =>
        prev.map((d) =>
          d.id === donationId ? { ...d, status: 'Claimed', urgent: false } : d
        )
      );

      const newClaim = {
        id: `CLM-${Math.floor(210 + Math.random() * 780)}`,
        donationId: target.id,
        foodName: target.name,
        donorName: target.donorName,
        location: target.location,
        quantity: target.quantity,
        pickupWindow: target.pickupDeadline,
        volunteer: 'Pending volunteer match',
        status: 'Approved · Awaiting Pickup',
        claimedBy: claimerName || user?.organisation || 'Asha Community Kitchen',
      };

      setNgoClaims((prev) => [newClaim, ...prev]);
      showToast(`Claimed "${target.name}" for pickup.`);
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
      showToast(`Published "${entry.name}" (${entry.id}).`);
      return entry;
    },
    [user, showToast]
  );

  const toggleDonationStatus = useCallback(
    (donationId, explicitStatus) => {
      setDonations((prev) =>
        prev.map((d) => {
          if (d.id !== donationId) return d;
          const nextStatus =
            explicitStatus ||
            (d.status === 'Claimed' || d.status === 'Completed'
              ? 'Available Now'
              : 'Completed');
          return { ...d, status: nextStatus };
        })
      );
      showToast('Updated donation listing status.');
    },
    [showToast]
  );

  const resolveClaim = useCallback(
    (claimId, decision) => {
      setNgoClaims((prev) =>
        prev.map((c) => {
          if (c.id !== claimId) return c;
          return {
            ...c,
            status:
              decision === 'approve'
                ? 'Approved · Awaiting Pickup'
                : 'Declined',
          };
        })
      );
      showToast(
        decision === 'approve'
          ? `Approved claim ${claimId} for pickup.`
          : `Declined claim ${claimId}.`
      );
    },
    [showToast]
  );

  const updateTaskStatus = useCallback(
    (taskId, nextStatus) => {
      setVolunteerTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
      );
      showToast(`Pickup ${taskId} updated to ${nextStatus}.`);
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
        resolveClaim,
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

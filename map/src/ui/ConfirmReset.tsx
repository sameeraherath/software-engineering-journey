import { motion } from 'framer-motion';

// An in-page "Are you sure?" box (browser confirm() popups block the page).
export function ConfirmReset({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
  return (
    <motion.div
      className="backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="confirm" role="alertdialog" aria-labelledby="confirm-title">
        <h2 id="confirm-title">Back to base camp?</h2>
        <p>This clears every tick on this browser. Your README files are not changed.</p>
        <div className="confirm-actions">
          <button className="btn" onClick={onNo} autoFocus>
            Keep my progress
          </button>
          <button className="btn danger" onClick={onYes}>
            Reset
          </button>
        </div>
      </div>
    </motion.div>
  );
}

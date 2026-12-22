import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { Modal } from '@components/common/Modal';
import { _getLockCount } from '@components/common/Modal/scrollLock';

afterEach(() => {
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
});

describe('Modal', () => {
  it('does not render when closed', () => {
    render(
      <Modal isOpen={false} onClose={() => {}} title="Hi">
        body
      </Modal>
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders as an accessible dialog with a labelled title', () => {
    render(
      <Modal isOpen onClose={() => {}} title="Confirm">
        body
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Confirm');
  });

  it('closes on Escape, backdrop and close button', () => {
    const onClose = jest.fn();
    const { rerender } = render(
      <Modal isOpen onClose={onClose} title="T">
        body
      </Modal>
    );
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    fireEvent.mouseDown(screen.getByTestId('modal-backdrop'));
    fireEvent.click(screen.getByRole('button', { name: /close dialog/i }));
    expect(onClose).toHaveBeenCalledTimes(3);

    rerender(
      <Modal isOpen onClose={onClose} title="T" closeOnBackdrop={false}>
        body
      </Modal>
    );
    fireEvent.mouseDown(screen.getByTestId('modal-backdrop'));
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('traps focus and restores focus to the trigger on close', () => {
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open
          </button>
          <Modal isOpen={open} onClose={() => setOpen(false)} title="T">
            <button type="button">Inside</button>
          </Modal>
        </>
      );
    }

    render(<Harness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    opener.focus();
    fireEvent.click(opener);

    const closeBtn = screen.getByRole('button', { name: /close dialog/i });
    const insideBtn = screen.getByRole('button', { name: 'Inside' });
    expect(document.activeElement).toBe(closeBtn);

    insideBtn.focus();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });
    expect(document.activeElement).toBe(closeBtn);

    fireEvent.click(closeBtn);
    expect(document.activeElement).toBe(opener);
  });

  it('keeps scroll locked until the last nested modal closes', () => {
    function Nested({ outer, inner }: { outer: boolean; inner: boolean }) {
      return (
        <>
          <Modal isOpen={outer} onClose={() => {}} title="Outer">
            outer
          </Modal>
          <Modal isOpen={inner} onClose={() => {}} title="Inner">
            inner
          </Modal>
        </>
      );
    }

    const { rerender } = render(<Nested outer inner={false} />);
    expect(_getLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe('hidden');

    rerender(<Nested outer inner />);
    expect(_getLockCount()).toBe(2);

    rerender(<Nested outer inner={false} />);
    expect(_getLockCount()).toBe(1);
    expect(document.body.style.overflow).toBe('hidden');

    rerender(<Nested outer={false} inner={false} />);
    expect(_getLockCount()).toBe(0);
    expect(document.body.style.overflow).toBe('');
  });

  it('supports Shift+Tab wrapping, empty focusable dialogs, actions slot, and scrollLock containers', () => {
    const scrollEl = document.createElement('div');
    scrollEl.setAttribute('data-modal-scroll-lock', 'true');
    scrollEl.style.overflow = 'auto';
    document.body.appendChild(scrollEl);

    try {
      const { rerender, unmount } = render(
        <Modal
          isOpen
          onClose={() => {}}
          ariaLabelledBy="dialog-heading"
          size="wide"
          variant="editorial"
          actions={<button type="button">Save</button>}
        >
          <h2 id="dialog-heading">Editorial</h2>
          <button type="button" hidden>
            HiddenBtn
          </button>
        </Modal>
      );

      expect(scrollEl.style.overflow).toBe('hidden');
      const saveBtn = screen.getByRole('button', { name: 'Save' });
      expect(document.activeElement).toBe(saveBtn);

      // Shift+Tab on first focusable wraps to last; Tab with escaped focus pulls back in
      fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab', shiftKey: true });
      expect(document.activeElement).toBe(saveBtn);

      document.body.focus();
      fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });
      expect(document.activeElement).toBe(saveBtn);

      // Dialog with zero visible focusables keeps focus on the dialog node
      rerender(
        <Modal isOpen onClose={() => {}} ariaLabelledBy="dialog-heading">
          <h2 id="dialog-heading">No Buttons</h2>
          <button type="button" style={{ display: 'none' }}>
            Invisible
          </button>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      fireEvent.keyDown(dialog, { key: 'Tab' });
      expect(document.activeElement).toBe(dialog);

      unmount();
      expect(scrollEl.style.overflow).toBe('auto');
    } finally {
      scrollEl.remove();
    }
  });
});

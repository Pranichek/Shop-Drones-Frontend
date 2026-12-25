import type { ReactNode } from "react";
import ReactModal from "react-modal";
import styles from "./Modal.module.css";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	title: string;
	children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
	return (
		<ReactModal
			isOpen={isOpen}
			onRequestClose={onClose}
			shouldCloseOnEsc
			shouldCloseOnOverlayClick
			contentLabel={title}
			className={styles.modal}
			overlayClassName={styles.overlay}
		>
			<div className={styles.header}>
				<h2 className={styles.title}>{title}</h2>
				<button
					type="button"
					className={styles.closeButton}
					onClick={onClose}
					aria-label="Закрити"
				>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						aria-hidden="true"
					>
						<path
							d="M18 6L6 18M6 6L18 18"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</button>
			</div>
			<div className={styles.content}>{children}</div>
		</ReactModal>
	);
}

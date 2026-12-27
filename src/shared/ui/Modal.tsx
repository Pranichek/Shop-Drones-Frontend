import type { ReactNode } from "react";
import ReactModal from "react-modal";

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
		>
			<div className="modal-header">
				<h2 className="modal-title">{title}</h2>
				<button
					type="button"
					className="modal-close"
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
			<div className="modal-body">{children}</div>
		</ReactModal>
	);
}

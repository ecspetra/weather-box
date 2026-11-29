import React, {FC} from 'react';
import './Notice.scss';

type NoticeProps = {
	message: string;
	onDismiss: () => void;
};

const Notice: FC<NoticeProps> = ({message, onDismiss}) => (
	<div className="notice" role="status">
		<p>{message}</p>
		<button type="button" className="notice__close" onClick={onDismiss} aria-label="Dismiss message">
			<svg viewBox="0 0 16 16" aria-hidden="true">
				<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
			</svg>
		</button>
	</div>
);

export default Notice;

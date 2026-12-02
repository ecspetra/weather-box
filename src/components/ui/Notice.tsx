import {Button} from './Button';
import {CloseIcon} from './Icon';
import styles from './Notice.module.scss';

type NoticeProps = {
	message: string;
	onDismiss: () => void;
};

export const Notice = ({message, onDismiss}: NoticeProps) => (
	<div role="status" className={styles.notice}>
		<p className={styles.message}>{message}</p>
		<Button variant="outline" size="icon" onClick={onDismiss} aria-label="Dismiss message">
			<CloseIcon size={12} />
		</Button>
	</div>
);

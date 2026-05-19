import CircularProgress, {
  CircularProgressProps,
} from "@mui/material/CircularProgress";

import styles from "./circularProgressIndicator.module.scss";

function circularProgressIndicator(
  props: CircularProgressProps & { value: number; className?: string },
) {
  return (
    <div className={`${styles.circularProgressWrap} ${props.className}`}>
      <CircularProgress enableTrackSlot variant="determinate" {...props} />
      <div className={styles.circularProgressLabelWrapper}>
        <p
          className={styles.circularProgressLabel}
        >{`${Math.round(props.value)}%`}</p>
      </div>
    </div>
  );
}

export default circularProgressIndicator;

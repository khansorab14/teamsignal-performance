import HabitCard from '@/app/components/habitCard/HabitCard';
import styles from './signalMeasures.module.scss';
import commonStyles from "@/app/components/style.module.scss";
import TextDividerCard from '@/app/components/textDividerCard/TextDividerCard';
import CustomAnimation from '@/app/components/customAnimation';

export interface Habit {
  habitName: string;
  habitDescription: string;
  keyInsight: string;
  icon: string;
}

export interface TeamSignalMeasuresData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  habits: Habit[];
  bottomText: string;
}

interface TeamSignalMeasuresProps {
  data: TeamSignalMeasuresData;
}

function SignalMeasures({ data }: TeamSignalMeasuresProps) {
  // Destructure for cleaner access
  const { headingNormal, headingBold, subheading, habits, bottomText } = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typSignalMeasures}`}>
      <div className="cm-container">
        
        {/* Section Header */}
        <div className={commonStyles.secHead}>
          <CustomAnimation>
          <h2 className={commonStyles.secTitle}>
            {headingNormal} <span className="cm-bold">{headingBold}</span>
          </h2>
          </CustomAnimation>
          <CustomAnimation delay={0.1}>
            <p className={commonStyles.secSubTitle}>{subheading}</p>
          </CustomAnimation>
        </div>

        {/* Section Content */}
        <div className={commonStyles.secCont}>
          <div className={styles.bsSignalMeasures}>
            
            {/* Habits List Mapping */}
            <ul className={styles.measuresList}> 
              {habits.map((item, index) => (
                <li key={index} className={styles.measuresItems}>
                  <CustomAnimation delay={index * 0.1}>
                    <HabitCard 
                      habitName={item.habitName} 
                      habitDescription={item.habitDescription} 
                      habitFooterText={item.keyInsight}
                      // Assert the string as the specific union type
                      icon={item.icon as 'clarity' | 'trust' | 'resilience' | 'alignment'} 
                    />
                  </CustomAnimation>
                </li>
              ))}
            </ul>

            {/* Bottom Description */}
            {bottomText && (
              <CustomAnimation>
                <div className={styles.bottomDesc}>
                  <TextDividerCard text={bottomText} isInverse isSmallText/>
                </div>
              </CustomAnimation>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default SignalMeasures;
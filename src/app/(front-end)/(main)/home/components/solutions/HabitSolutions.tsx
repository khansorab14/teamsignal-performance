import Link from "next/link";
import commonStyles from "@/app/components/style.module.scss";
import styles from "./solution.module.scss";
import CustomAnimation from "@/app/components/customAnimation";
import HabitCard from "@/app/components/habitCard/HabitCard";

export interface TeamHabit {
  habitName: string;
  habitDescription: string;
  /** Restricts icon keys to the four core habits */
  icon: "clarity" | "trust" | "resilience" | "alignment";
}

export interface HabitsSection {
  headingNormal: string;
  headingBold: string;
  /** Paragraphs explaining the impact of habits on execution */
  description: string[];
  habitTitle: string;
  habitsList: TeamHabit[];
  /** Supporting text following the habits list */
  habitText: string;
  ctaText: string;
  ctaLink: string;
}

interface HabitSolutionsProps {
  data: HabitsSection;
}

export default async function HabitSolutions({ data }: HabitSolutionsProps) {
  const {
    headingNormal,
    headingBold,
    description,
    habitTitle,
    habitsList,
    habitText,
    ctaText,
    ctaLink,
  } = data;

  return (
    <div
      className={`${commonStyles.bsSection} ${commonStyles.bsSectionVariantBlue} ${commonStyles.bsSectionExecutionImprovesSection}`}
    >
      <div className={commonStyles.secHead}>
        <CustomAnimation>
          <h2 className={commonStyles.secTitle}>
            {headingNormal}
            <span className="cm-bold cm-line-break">{headingBold}</span>
          </h2>
        </CustomAnimation>
        <CustomAnimation delay={0.1}>
          {description.map((paragraph, index) => (
            <p key={index} className={commonStyles.secSubTitle}>
              {paragraph}
            </p>
          ))}
        </CustomAnimation>
      </div>
      <div className={commonStyles.secCont}>
        <div className="cm-container">
          <ul className={`${commonStyles.secContMultipleSectionWrap}`}>
            <li className={commonStyles.secContMultipleSectionItem}>
              <CustomAnimation>
                <h3 className={commonStyles.secSecondaryTitle}>{habitTitle}</h3>
              </CustomAnimation>
              <div className={styles.habitListWrap}>
                <div className={`${styles.habitListWrapGrid}`}>
                  {habitsList.map((habit, index) => (
                    <CustomAnimation
                      delay={index * 0.1}
                      className={styles.habitListWrapGridItem}
                      key={index}
                    >
                      <HabitCard
                        habitName={habit.habitName}
                        habitDescription={habit.habitDescription}
                        icon={
                          habit.habitName.toLocaleLowerCase() as TeamHabit["icon"]
                        }
                      />
                    </CustomAnimation>
                  ))}
                </div>
                <CustomAnimation>
                  <p className={styles.habitListFooterText}>{habitText}</p>
                </CustomAnimation>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <CustomAnimation>
        <div className={commonStyles.secFooterAction}>
          <Link
            href={ctaLink}
            className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
          >
            {ctaText}
          </Link>
        </div>
      </CustomAnimation>
    </div>
  );
}

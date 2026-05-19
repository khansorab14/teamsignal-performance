import Link from "next/link";
import styles from "../footer.module.scss";
import { FooterLinkProps } from "@/app/types/footerLinks";


function FooterDesktopLinks({data}:FooterLinkProps) {

    console.log(data, 'data footer');

  return (
    <ul className={styles.footerQuickLinksWrap}>
        {data.map((item, index) => {
            return (
                <li className={styles.footerQuickLinksItem} key={index}>
                    <h3 className={styles.footerQuickLinksTitle}>{item.title}</h3>
                    <ul className={styles.footerQuicklinks}>
                        {item.links.map((link, index) => {
                            return (
                                <li className={styles.footerQuicklinksItem} key={index}>
                                    <Link href={link.href} className={styles.footerQuicklinksLink}>{link.label}</Link>
                                </li>
                            )
                        })}
                    </ul>
                </li>
            )
        })}
    </ul>
  )
}

export default FooterDesktopLinks
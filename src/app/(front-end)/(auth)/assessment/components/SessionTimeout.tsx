"use client";

import React from 'react'
import Image from 'next/image'
import Card from "@/app/components/cards/Card";
import commonStyles from "@/app/components/style.module.scss";
import styles from "./sessiontTimeout.module.scss";
import { useRouter } from 'next/navigation';

export default function SessionTimeout() {
    const router = useRouter();
    const handleBtn = async () => {  
        router.push('/home');
    }
    return (
    <Card>
        <div className={styles.sessionTimeOut}>
            <div className={styles.imageWrap}>
            <Image src={"/images/oops.png"} alt="oops" height={420} width={400} />
            </div>
            <p style={{ fontSize: "16px", fontWeight: "500", }}>
            Session expired or assessment context missing. Please return to the dashboard.
            </p>
            <div className={styles.actWrap}>
                <button
                    onClick={handleBtn}
                    className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin}`}
                    >
                    <p className={styles.btnTitle}>Back To Home</p>
                </button>
            </div>
        </div>
    </Card>
  )
}

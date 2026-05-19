    "use client"
    import AuthLayout from '@/app/components/authLayout/AuthLayout';
    import formStyles from "@/app/components/form/form.module.scss";
    import commonStyles from  '@/app/components/style.module.scss';
import Timer from '@/app/components/timer/Timer';
    import Image from 'next/image';
    import { useState } from 'react';
    import OtpInput from 'react-otp-input';
// import Timer from './Timer';

    function OtpForm() {

    const [otp, setOtp] = useState('');
    const [canResend, setCanResend] = useState(false);
    const [timerReset, setTimerReset] = useState(0);

    const handleResend = () => {
        console.log("Resend OTP API call");
        setCanResend(false);
        setTimerReset((prev) => prev + 1);
    };


    return (
        <AuthLayout
            title='Hello!'
            subtitle='Register with your team now.'
            description='Stop guessing what&apos;s holding you back. Get clear, actionable insights from those who work with you every day.'
        >
            <div className={formStyles.formWrap}>
                <div className={formStyles.formHeadWrap}>
                    <h2 className={formStyles.logoWrap}>
                        <Image src={"/images/logo-white.svg"} alt='logo' width={306} height={60} />
                    </h2>
                    <div className={formStyles.formHeadTitleWrap}>
                        <strong className={formStyles.formHeadTitle}>Verify Email</strong>
                        <p className={formStyles.formHeadDescription}>Verify your Email with OTP sent to your registered Email wizcrxxxxxxxx.com</p>
                    </div>
                </div>
                <div className={formStyles.formContentWrap}>
                    <form className={formStyles.form}>
                        <ul className={formStyles.form}>
                            <li className={` ${formStyles.formGroup} ${formStyles.otpGroup} `}>
                                <OtpInput
                                    value={otp}
                                    onChange={setOtp}
                                    numInputs={4}
                                    renderInput={(props) => <input {...props} className={formStyles.otpInput}/>}
                                    containerStyle={formStyles.otpField}
                                />
                                <div className={`${formStyles.optResend}`}>
                                    <button
                                        type="button"
                                        disabled={canResend}
                                        className={`${commonStyles.bsBtn} ${commonStyles.btnLink}`}
                                        onClick={handleResend}
                                    >
                                        Resend OTP
                                    </button>

                                    <Timer
                                        duration={60}
                                        resetTrigger={timerReset}
                                        onComplete={() => setCanResend(true)}
                                        icon='icon-timer'
                                    />

                                </div>
                            </li>  
                        </ul>
                        <div className={formStyles.loginActionWrap}>
                            <button className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin}`}>Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthLayout>
    )
    }

    export default OtpForm
"use client"; // Diperlukan agar animasi React berjalan di browser (sisi klien)

import { useEffect, useState } from "react";

export default function Home() {
    // State untuk Animasi Mengetik Otomatis
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(100);

    const textArray = ["Pengembang Web.", "Desainer UI/UX.", "Penulis Kode.", "Freelancer."];

    useEffect(() => {
        let timer = setTimeout(() => {
            handleType();
        }, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, loopNum, typingSpeed]);

    const handleType = () => {
        const i = loopNum % textArray.length;
        const fullText = textArray[i];

        if (isDeleting) {
            setDisplayText(fullText.substring(0, displayText.length - 1));
            setTypingSpeed(50);
        } else {
            setDisplayText(fullText.substring(0, displayText.length + 1));
            setTypingSpeed(100);
        }

        if (!isDeleting && displayText === fullText) {
            setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayText === "") {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setTypingSpeed(500);
        }
    };

    // Fungsi Menangani Pengiriman Form
    const handleSubmit = (event) => {
        event.preventDefault();
        const name = event.target.name.value;
        alert(`Terima kasih, ${name}! Pesan Anda telah diterima.`);
        event.target.reset();
    };

    return (
        <>
            <header>
                <nav className="navbar">
                    <h1 className="logo">Porto<span>folio.</span></h1>
                    <ul className="nav-links">
                        <li><a href="#beranda">Beranda</a></li>
                        <li><a href="#tentang">Tentang</a></li>
                        <li><a href="#proyek">Proyek</a></li>
                        <li><a href="#kontak">Kontak</a></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section id="beranda" className="hero">
                    <div className="hero-content">
                        <h2>Halo, Saya Seorang <br /><span className="highlight">{displayText}</span></h2>
                        <p>Saya membangun antarmuka website yang cepat, responsif, dan elegan menggunakan kekuatan dasar Next.js dan React.</p>
                        <a href="#proyek" className="btn">Lihat Karya Saya</a>
                    </div>
                </section>

                <section id="tentang" className="section">
                    <div className="container">
                        <h2 className="section-title">Tentang Saya</h2>
                        <p className="section-text">Saya adalah seorang pengembang frontend yang berfokus pada penulisan kode yang bersih dan menciptakan pengalaman pengguna yang mulus menggunakan ekosistem React modern.</p>
                    </div>
                </section>

                <section id="proyek" className="section bg-light">
                    <div className="container">
                        <h2 className="section-title">Proyek Terbaru</h2>
                        <div className="project-grid">
                            <div className="card">
                                <h3>Landing Page Toko</h3>
                                <p>Desain landing page responsif untuk toko sepatu online menggunakan React dan CSS.</p>
                                <a href="#" className="btn-small">Lihat Proyek</a>
                            </div>
                            <div className="card">
                                <h3>Aplikasi Pencatat</h3>
                                <p>Aplikasi to-do list interaktif yang menggunakan Next.js dan penyimpanan lokal.</p>
                                <a href="#" className="btn-small">Lihat Proyek</a>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="kontak" className="section">
                    <div className="container">
                        <h2 className="section-title">Hubungi Saya</h2>
                        <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
                            <input type="text" id="name" name="name" placeholder="Nama Anda" required />
                            <input type="email" id="email" name="email" placeholder="Email Anda" required />
                            <textarea id="message" name="message" rows="5" placeholder="Pesan Anda" required></textarea>
                            <button type="submit" className="btn">Kirim Pesan</button>
                        </form>
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Portofolio Saya. Dibuat dengan ❤️ menggunakan Next.js.</p>
            </footer>
        </>
    );
}

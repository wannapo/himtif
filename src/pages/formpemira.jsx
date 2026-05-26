import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import "./formpemira.css";

export default function Formpemira() {
  const [open, setOpen] = useState(false);
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [kelas, setKelas] = useState("");
  const [jabatan, setJabatan] = useState("");
  const [paslon, setPaslon] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paslon) {
      alert("Pilih salah satu paslon dulu dong, Brok!");
      return;
    }

    const { data, error } = await supabase
      .from("votes")
      .insert([
        {
          nama: nama,
          nim: nim,
          kode_kelas: kelas,
          jabatan: jabatan,
          paslon: paslon,
        },
      ]);

    if (error) {
      if (error.code === "23505") {
        alert("Gagal! NIM atau Kelas ini terdeteksi sudah menggunakan hak suara sebelumnya.");
      } else {
        alert("Terjadi kesalahan sistem: " + error.message);
      }
    } else {
      alert(`Berhasil! Suara Anda untuk posisi ${jabatan} berhasil masuk.`);
      
      setNama("");
      setNim("");
      setKelas("");
      setJabatan("");
      setPaslon("");
    }
  };

  return (
    <div className="formpemira-wrapper">
      <div className="formpemira-container">
        <div className="formpemira-card">
          
          <div className="formpemira-navbar">
            <Link to="/">
              <img src="/images/logohimtif.png" alt="HIMTIF" className="logo-img" />
            </Link>
            <button className="burger" onClick={() => setOpen(true)}>☰</button>
          </div>

          {open && (
            <div className="sidebar-overlay" onClick={() => setOpen(false)}>
              <div className="sidebar" onClick={(e) => e.stopPropagation()}>
                <button className="close" onClick={() => setOpen(false)}>✕</button>
                <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                <Link to="/struktur" onClick={() => setOpen(false)}>Struktur</Link>
                <Link to="/galeri" onClick={() => setOpen(false)}>Galeri</Link>
                <Link to="/produk" onClick={() => setOpen(false)}>Produk</Link>
                <Link to="/pemira" onClick={() => setOpen(false)}>Pemira</Link>
              </div>  
            </div>
          )}

          <div className="formpemira-header">
            <img src="/images/logohimtif.png" className="logo" alt="logo" />
          </div>

          <h2 className="title">FORM PEMIRA HIMTIF</h2>
          <p className="desc">Silakan isi data diri dan pilih pasangan calon.</p>

          <form className="form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Nama</label>
              <input
                type="text"
                placeholder="Masukkan nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>NIM</label>
              <input
                type="text"
                placeholder="Masukkan NIM"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Kelas</label>
              <input
                type="text"
                placeholder="Masukkan kelas"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Jabatan</label>
              <select 
                required 
                value={jabatan} 
                onChange={(e) => setJabatan(e.target.value)}
                style={{ cursor: 'pointer' }}
              >
                <option value="" disabled hidden>Masukkan jabatan</option>
                <option value="Ketua Kelas">Ketua Kelas</option>
                <option value="Wakil Kelas">Wakil Kelas</option>
              </select>
            </div>

            <h3 className="pilihan-title">Pilih Paslon</h3>

            <div className="paslon-container">
              <label className={`paslon-card ${paslon === "1" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paslon"
                  value="1"
                  checked={paslon === "1"}
                  onChange={() => setPaslon("1")}
                  hidden
                />
                <div className="paslon-header">Paslon 1</div>
                <div className="paslon-form-content">
                  <div className="calon">
                    <img src="/images/user.png" alt="Ketua" className="foto" />
                    <p>Ketua</p>
                  </div>
                  <div className="calon">
                    <img src="/images/user.png" alt="Wakil" className="foto" />
                    <p>Wakil</p>
                  </div>
                </div>
              </label>

              <label className={`paslon-card ${paslon === "2" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paslon"
                  value="2"
                  checked={paslon === "2"}
                  onChange={() => setPaslon("2")}
                  hidden
                />
                <div className="paslon-header">Paslon 2</div>
                <div className="paslon-form-content">
                  <div className="calon">
                    <img src="/images/user.png" alt="Ketua" className="foto" />
                    <p>Ketua</p>
                  </div>
                  <div className="calon">
                    <img src="/images/user.png" alt="Wakil" className="foto" />
                    <p>Wakil</p>
                  </div>
                </div>
              </label>
            </div>

            <button type="submit" className="submit-btn">
              Kirim Pilihan
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
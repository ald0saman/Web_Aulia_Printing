import "../../../Styles/Undangan/Kirim.css";

// React
import { useEffect, useState } from "react";

// React Bootstrap
import { Container, Form, Button, Table } from 'react-bootstrap';

// React Bootstrap Icons
import { Link, TextLeft, Whatsapp } from "react-bootstrap-icons";

const KirimUndangan = () => {
    const [undaganKey, setUndaganKey] = useState("");

    const [namaTamu, setNamaTamu] = useState(JSON.parse(localStorage.getItem("namaTamu"))?.join("\n") || "");
    const [daftarTamu, setDaftarTamu] = useState(JSON.parse(localStorage.getItem("namaTamu")) || []);
    const [textPengantar, setTextPengantar] = useState(localStorage.getItem("textPengantar") || `Assalamu'alaikum warahmatullahi wabarakatuh,
Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i *[nama]* untuk menghadiri acara kami. Berikut adalah link undangan. Untuk informasi lebih lengkap mengenai acara, silakan kunjungi:

[link-undangan]

Kehadiran dan doa restu dari Bapak/Ibu/Saudara/i akan menjadi kebahagiaan bagi kami.
*Mohon maaf, undangan ini hanya dibagikan melalui pesan ini.*

Terima kasih atas perhatian dan kehadirannya. Jangan lupa untuk tetap menjaga kesehatan. Sampai jumpa di acara kami!`);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setUndaganKey(params.get("id"));
    }, []);

    const handleDaftarNamaTamu = () => {
        setDaftarTamu(namaTamu.split("\n").map(name => name.replace(/[^a-zA-Z0-9&,. ]/g, '').trim()));

        localStorage.setItem("namaTamu", JSON.stringify(namaTamu.split("\n").map(name => name.replace(/[^a-zA-Z0-9&,. ]/g, '').trim())));
        localStorage.setItem("textPengantar", textPengantar);
        return 1;
    }

    const handleClickNamaTamu = (index, item) => {
        let linkUndangan = `https://undangan.auliaprinting.my.id/${undaganKey}/?to=${item.replace(/ /g, '%20').replace(/\./g, '%2E').replace(/,/g, '%2C').replace(/&/g, '%26')}`;
        let textPengantarEx = textPengantar.replace(/\[nama\]/g, item).replace(/\[link-undangan\]/g, linkUndangan);

        switch (index) {
            case 1:
                navigator.clipboard.writeText(linkUndangan);
                break;

            case 2:
                navigator.clipboard.writeText(textPengantarEx);
                break;

            case 3:
                let whatsappLink = "https://api.whatsapp.com/send?phone=&text=" + encodeURIComponent(textPengantarEx);
                window.open(whatsappLink, "_blank");
                break;

            default:
                break;
        }
        return 1;
    }

    return (
        <section id="kirim-undangan" className="kirim-undangan">
            <Container>
                <div className="kirim-undangan-form">
                    <h1 className="text-center">Kirim Undangan</h1>

                    <Form.Group className="mb-4">
                        <Form.Label>Nama Tamu</Form.Label>
                        <Form.Control as="textarea" rows={4} defaultValue={namaTamu} onInput={(e) => setNamaTamu(e.target.value)} />
                        <Form.Text>* Gunakan baris baru (↵) untuk memisahkan setiap nama yang akan Anda undang.</Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label>Text Pegantar</Form.Label>
                        <Form.Control as="textarea" rows={12} defaultValue={textPengantar} onChange={(e) => setTextPengantar(e.target.value)} />
                        <Form.Text>* [nama] akan digantikan secara otomatis dengan nama penerima undangan.</Form.Text>
                        <br />
                        <Form.Text>* [link-undangan] akan digantikan secara otomatis dengan link undangan yang sesuai dengan acara.</Form.Text>
                    </Form.Group>

                    <Button onClick={handleDaftarNamaTamu}>Buat Daftar Nama Tamu</Button>
                </div>

                <div className="kirim-undangan-daftar">
                    <h1>Daftar Nama Tamu</h1>

                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Nama</th>
                                <th>Opsi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {daftarTamu?.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td className="w-50">{item}</td>
                                    <td>
                                        <div className="d-flex flex-wrap gap-2 row-gap-2">
                                            <Button className="d-flex align-items-center justify-content-center gap-2" onClick={() => handleClickNamaTamu(1, item)}><Link size={16} color="#fff" /> Link</Button>
                                            <Button className="d-flex align-items-center justify-content-center gap-2" onClick={() => handleClickNamaTamu(2, item)}><TextLeft size={16} color="#fff" /> Text</Button>
                                            <Button className="d-flex align-items-center justify-content-center gap-2" onClick={() => handleClickNamaTamu(3, item)}><Whatsapp size={16} color="#fff" /> WhatsApp</Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </Container>
        </section>
    )
}

export default KirimUndangan

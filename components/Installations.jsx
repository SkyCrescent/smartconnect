"use client";

import {useEffect, useMemo, useState} from "react";
import {
    Home,
    Table2,
    Plus,
    Pencil,
    Trash2,
    Download,
    X,
    Search,
    Eye,
} from "lucide-react";
import axios from "axios";

export default function Installations() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [deleteId, setDeleteId] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [search, setSearch] = useState("");

    const [form, setForm] = useState({
        nom: "",
        imei: "",
        adresse: "",
        numero: "",
        date: "",
    });

    const [data, setData] = useState([]);


    //    {
    //             id: 1,
    //             nom: "Freze Crescent Nounga",
    //             imei: "860480084321846",
    //             adresse: "Pointe-Noire",
    //             numero: "05 758 40 84",
    //             date: "2026-05-15",
    //         },
    //         {
    //             id: 2,
    //             nom: "Jordan Mavoungou",
    //             imei: "860480085542622",
    //             adresse: "Brazzaville",
    //             numero: "05 086 23 50",
    //             date: "2026-05-14",
    //         },
    //         {
    //             id: 3,
    //             nom: "Kevin Samba",
    //             imei: "860480086524686",
    //             adresse: "Dolisie",
    //             numero: "05 610 20 68",
    //             date: "2026-05-15",
    //         },

    const [editId, setEditId] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const filteredData = useMemo(() => {

        const value = search
            .toLowerCase()
            .replace(/\s/g, "");

        return data.filter((item) => {

            // sécurité
            const nom = item.nom_client || "";
            const imei = item.IME_ODU || "";
            const adresse = item.adresse || "";
            const numero = item.numero || "";
            const dat = item.dat || "";

            // date
            const rawDate = new Date(dat);

            const month = String(rawDate.getMonth() + 1).padStart(2, "0");
            const year = String(rawDate.getFullYear());

            // filtre mois
            const matchMonth =
                !selectedMonth || month === selectedMonth;

            // filtre année
            const matchYear =
                !selectedYear || year === selectedYear;

            const formatFR = rawDate
                .toLocaleDateString("fr-FR")
                .toLowerCase()
                .replace(/\s/g, "");

            const formatISO = dat
                .toLowerCase()
                .replace(/\s/g, "");

            const matchSearch =
                nom.toLowerCase().includes(value) ||
                imei.toLowerCase().includes(value) ||
                adresse.toLowerCase().includes(value) ||
                numero.toLowerCase().replace(/\s/g, "").includes(value) ||
                formatFR.includes(value) ||
                formatISO.includes(value);

            return matchSearch && matchMonth && matchYear;
        });

    }, [search, data, selectedMonth, selectedYear]);

    const getData = async () => {
        try {
            const response = await axios.get(`${apiUrl}/enregistrement/getAllInstallations.php`);
            if (response.data.data && response.data.data.length > 0) {
                setData(response.data.data);
                //  console.log(response.data.data)
            } else {
                setData([]);
            }
        } catch (error) {
            //    console.error("Erreur récupération API:", error);
            setData([]);
        }
    };
    useEffect(() => {
        getData();
    }, []);
    const handleSave2 = async () => {
        if (
            !form.nom ||
            !form.imei ||
            !form.adresse ||
            !form.numero ||
            !form.date
        ) {
            return;
        }

        if (editId) {
            // setData((prev) =>
            //     prev.map((item) =>
            //         item.id === editId ? { ...form, id: editId } : item
            //     )
            // );


            const formData = new FormData();
            formData.append("nom", form.nom);
              formData.append("imei", form.imei);
              formData.append("adresse", form.adresse);
              formData.append("numero", form.numero);
              formData.append("dat", form.date);
            const response = await axios.post(
                `${apiUrl}/enregistrement/getAllInstallations.php`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            //    await axios.post(`${apiUrl}/Produits/deleteProduits.php`, { id });
            await getData();

        } else {




            const formData = new FormData();
            formData.append("id", editId);
            formData.append("nom", form.nom);
            formData.append("imei", form.imei);
            formData.append("adresse", form.adresse);
            formData.append("numero", form.numero);
            formData.append("dat", form.date);
            const response = await axios.post(
                `${apiUrl}/enregistrement/updateInstallations.php`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            //    await axios.post(`${apiUrl}/Produits/deleteProduits.php`, { id });
            await getData();


            setData((prev) => [
                ...prev,
                {
                    ...form,
                    id: Date.now(),
                },
            ]);
        }

        setForm({
            nom: "",
            imei: "",
            adresse: "",
            numero: "",
            date: "",
        });

        setEditId(null);
        setShowModal(false);
    };

    const handleSave = async () => {

        if (
            !form.nom ||
            !form.imei ||
            !form.adresse ||
            !form.numero ||
            !form.date
        ) {
            return;
        }

        try {

            const formData = new FormData();

            formData.append("nom", form.nom);
            formData.append("imei", form.imei);
            formData.append("adresse", form.adresse);
            formData.append("numero", form.numero);
            formData.append("dat", form.date);

            // =========================
            // UPDATE
            // =========================
            if (editId) {

                formData.append("id", editId);

                await axios.post(
                    `${apiUrl}/enregistrement/updateInstallations.php`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                await getData();

            }

                // =========================
                // ADD
            // =========================
            else {

                await axios.post(
                    `${apiUrl}/enregistrement/createNewInstallations.php`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );

                await getData();

            }



            setForm({
                nom: "",
                imei: "",
                adresse: "",
                numero: "",
                date: "",
            });

            setEditId(null);
            setShowModal(false);

        } catch (error) {
            console.log(error);
        }
    };

    const handleNumberOnly = (value) => {
        return value.replace(/\D/g, "");
    };

    const handleDelete2 = async () => {

        setData((prev) =>
            prev.filter((item) => item.id !== deleteId)
        );

        setDeleteId(null);


        const formData = new FormData();
        formData.append("id", editId);

        const response = await axios.post(
            `${apiUrl}/enregistrement/deleteInstallations.php`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        await getData()
    };
    const handleDelete = async () => {

        try {

            // suppression visuelle immédiate
            setData((prev) =>
                prev.filter((item) => item.id !== deleteId)
            );

            const formData = new FormData();
            formData.append("id", deleteId);

            await axios.post(
                `${apiUrl}/enregistrement/deleteInstallations.php`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setDeleteId(null);

            await getData();

        } catch (error) {
            console.log(error);
        }
    };
    const handleEdit = (item) => {

        setForm({
            nom: item.nom_client || "",
            imei: item.IME_ODU || "",
            adresse: item.adresse || "",
            numero: item.numero || "",
            date: item.dat || "",
        });

        setEditId(item.id);

        setShowModal(true);
    };

    const exportReport = () => {
        const today = new Date().toLocaleDateString("fr-FR");

        let text = `Rapport du ${today}\n\n`;
        text += `Total Installation : ${filteredData.length}\n\n`;

        filteredData.forEach((item) => {
            text += `${item.IME_ODU}\n`;
            text += `${item.numero}\n\n`;
        });

     //   text += `\n${filteredData[0]?.nom_client || ""}`;
        text += `Freze Crescent Nounga`;

        const blob = new Blob([text], { type: "text/plain" });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "rapport.txt";
        a.click();
    };
    return (
        <main className="min-h-screen  flex">

            {/* SIDEBAR */}

            {/* CONTENU */}
            <section className="flex-1 p-5 md:p-8 overflow-auto">

                {/* HEADER */}
                <div
                    className="
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-4
            mb-6
          "
                >
                    <div>
                        <h1 className="text-4xl font-bold text-white">
                            Installations {filteredData.length}
                        </h1>

                        <p className="text-white/80 mt-1">
                            Gestion des clients et installations
                        </p>
                    </div>

                    <button
                        onClick={exportReport}
                        className="
              flex
              items-center
              gap-2
              bg-white
              text-violet-700
              px-5
              py-3
              rounded-2xl
              font-semibold
              shadow-lg
              hover:scale-105
              transition
            "
                    >
                        <Download size={20}/>
                        Exporter
                    </button>
                </div>

                {/* FILTRE */}
                <div className="relative mb-6">
                    <Search
                        className="absolute left-3 top-3 text-violet-700"
                        size={20}
                    />

                    <input
                        type="text"
                        placeholder="Recherche par nom, IMEI, adresse ou numéro..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="
              w-full
              py-4
              pl-12
              pr-4
              rounded-2xl
              bg-white/80
              outline-none
              shadow-lg
            "
                    />
                </div>
                <div className="flex gap-4 mb-6">

                    {/* MOIS */}
                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="
            py-3
            px-4
            rounded-2xl
            bg-white/80
            outline-none
            shadow-lg
        "
                    >
                        <option value="">Tous les mois</option>

                        <option value="01">Janvier</option>
                        <option value="02">Février</option>
                        <option value="03">Mars</option>
                        <option value="04">Avril</option>
                        <option value="05">Mai</option>
                        <option value="06">Juin</option>
                        <option value="07">Juillet</option>
                        <option value="08">Août</option>
                        <option value="09">Septembre</option>
                        <option value="10">Octobre</option>
                        <option value="11">Novembre</option>
                        <option value="12">Décembre</option>
                    </select>

                    {/* ANNÉE */}
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="
            py-3
            px-4
            rounded-2xl
            bg-white/80
            outline-none
            shadow-lg
        "
                    >
                        <option value="">Toutes les années</option>


                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                        <option value="2029">2029</option>
                        <option value="2030">2030</option>
                        <option value="2031">2031</option>
                    </select>

                </div>

                {/* TABLEAU */}
                <div
                    className="
            overflow-auto
            rounded-3xl
            bg-white/20
            backdrop-blur-lg
            border
            border-white/20
            shadow-2xl
          "
                >
                    <table className="w-full min-w-[900px]">
                        <thead>
                        <tr className="text-white border-b border-white/20">
                            <th className="text-left p-5">Nom</th>
                            <th className="text-left p-5">IMEI</th>
                            <th className="text-left p-5">Adresse</th>
                            <th className="text-left p-5">Numéro</th>
                            <th className="text-left p-5">Date</th>
                            <th className="text-center p-5">Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredData.map((item) => (
                            <tr
                                onClick={() => setSelectedItem(item)}
                                key={item.id}
                                className="
                     border-b
        border-white/10
        hover:bg-white/10
        transition
        cursor-pointer
                  "
                            >
                                <td className="p-5 text-white">{item.nom_client}</td>
                                <td className="p-5 text-white">{item.IME_ODU}</td>
                                <td className="p-5 text-white">{item.adresse}</td>
                                <td className="p-5 text-white">{item.numero}</td>
                                <td className="p-5 text-white">
                                    {new Date(item.dat).toLocaleDateString("fr-FR")}
                                </td>

                                <td className="p-5">
                                    <div className="flex justify-center gap-3">

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleEdit(item);
                                            }}
                                            className="
                          w-11
                          h-11
                          rounded-xl
                          bg-blue-500
                          text-white
                          flex
                          items-center
                          justify-center
                          hover:scale-110
                          transition
                        "
                                        >
                                            <Pencil size={18}/>
                                        </button>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setDeleteId(item.id);
                                            }}
                                            className="
                          w-11
                          h-11
                          rounded-xl
                          bg-red-500
                          text-white
                          flex
                          items-center
                          justify-center
                          hover:scale-110
                          transition
                        "
                                        >
                                            <Trash2 size={18}/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* BOUTON FLOTTANT */}
                <button
                    onClick={() => {
                        setShowModal(true);
                        setEditId(null);

                        setForm({
                            nom: "",
                            imei: "",
                            adresse: "",
                            numero: "",
                            date: "",
                        });
                    }}
                    className="
            fixed
            bottom-6
            right-6
            w-14
            h-14
            rounded-xl
            bg-violet-700
            text-white
            shadow-2xl
            flex
            items-center
            justify-center
            hover:scale-110
            transition
          "
                >
                    <Plus size={30}/>
                </button>

                {/* MODAL */}
                {showModal && (
                    <div
                        className="
              fixed
              inset-0
              bg-black/40
              backdrop-blur-sm
              flex
              items-center
              justify-center
              z-50
              p-4
            "
                    >
                        <div
                            className="
                w-full
                max-w-xl
                bg-white
                rounded-3xl
                p-6
                shadow-2xl
              "
                        >

                            {/* HEADER MODAL */}
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-sans text-violet-700">
                                    {editId ? "Modifier" : "Nouvelle Installation"}
                                </h2>

                                <button onClick={() => setShowModal(false)}>
                                    <X size={28}/>
                                </button>
                            </div>

                            {/* FORM */}
                            <div className="grid md:grid-cols-2 gap-4">

                                <div className="relative">

                                    <input
                                        type="text"
                                        placeholder=" "
                                        value={form.nom}
                                        onChange={(e) =>
                                            setForm({...form, nom: e.target.value})
                                        }
                                        className="
          peer
      w-full
      px-4
      pt-6
      pb-2
      rounded-xl
      bg-sky-50/80
      outline-none
      border border-transparent
      focus:border-violet-800
      transition
        "
                                    />

                                    <label
                                        className=" absolute left-4 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "
                                    >
                                        Nom client
                                    </label>

                                </div>

                                <div className="relative">

                                    <input
                                        type="text"
                                        placeholder=" "
                                        value={form.imei}
                                        onChange={(e) => {
                                            let val = handleNumberOnly(e.target.value).slice(0, 14);

                                            setForm({...form, imei: val});
                                        }}
                                        className="
            peer
      w-full
      px-4
      pt-6
      pb-2
      rounded-xl
      bg-sky-50/80
      outline-none
      border border-transparent
      focus:border-violet-800
      transition
        "
                                    />

                                    <label
                                        className=" absolute left-4 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "
                                    >
                                        IMEI ODU
                                    </label>

                                </div>


                                <div className="relative">

                                    <input
                                        type="text"
                                        placeholder=" "
                                        value={form.adresse}
                                        onChange={(e) =>
                                            setForm({...form, adresse: e.target.value})
                                        }
                                        className="
            peer
      w-full
      px-4
      pt-6
      pb-2
      rounded-xl
      bg-sky-50/80
      outline-none
      border border-transparent
      focus:border-violet-800
      transition
        "
                                    />

                                    <label
                                        className=" absolute left-4 top-4 text-black text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "
                                    >
                                        Adresse client
                                    </label>

                                </div>


                                <div className="relative">

                                    <input
                                        type="text"
                                        placeholder=" "
                                        value={form.numero}
                                        onChange={(e) => {
                                            let val = handleNumberOnly(e.target.value);

                                            setForm({...form, numero: val});
                                        }}
                                        className="
                                                    peer
                                              w-full
                                              px-4
                                              pt-6
                                              pb-2
                                              rounded-xl
                                              bg-sky-50/80
                                              outline-none
                                              border border-transparent
                                              focus:border-violet-800
                                              transition
                                                "
                                    />

                                    <label
                                        className=" absolute left-4 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "
                                    >
                                        Numéro
                                    </label>

                                </div>


                                <div className="md:col-span-2 flex gap-3">

                                    <div className="relative flex-1">

                                        <input
                                            type="date"
                                            value={form.date}
                                            onChange={(e) =>
                                                setForm({...form, date: e.target.value})
                                            }
                                            className="
                                                         peer
                                                  w-full
                                                  px-4
                                                  pt-6
                                                  pb-2
                                                  rounded-xl
                                                  bg-sky-50/80
                                                  outline-none
                                                  border border-transparent
                                                  focus:border-violet-800
                                                  transition
                                                    "
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            const today = new Date()
                                                .toISOString()
                                                .split("T")[0];

                                            setForm({...form, date: today});
                                        }}
                                        className="
            px-5
            rounded-xl
            bg-violet-700
            text-white
            font-sans
            hover:scale-105
            transition
        "
                                    >
                                        Aujourd’hui
                                    </button>

                                </div>

                            </div>

                            {/* BOUTON */}
                            <button
                                onClick={handleSave}
                                className="
                  w-full
                  mt-6
                  py-4
                  rounded-2xl
                  bg-violet-700
                  text-white
                  font-sans
                  hover:scale-[1.02]
                  transition
                "
                            >
                                {editId ? "Modifier" : "Enregistrer"}
                            </button>
                        </div>
                    </div>
                )}
            </section>
            {/* CONFIRM DELETE */}
            {deleteId && (
                <div
                    className="
      fixed
      inset-0
      bg-black/40
      backdrop-blur-sm
      flex
      items-center
      justify-center
      z-50
      p-4
    "
                >
                    <div
                        className="
        w-full
        max-w-md
        bg-white
        rounded-3xl
        p-6
        shadow-2xl
      "
                    >
                        <h2
                            className="
          text-2xl
          font-bold
          text-red-500
          mb-3
        "
                        >
                            Supprimer ?
                        </h2>

                        <p className="text-gray-600 mb-6">
                            Cette installation sera supprimée définitivement.
                        </p>

                        <div className="flex gap-3">

                            <button
                                onClick={() => setDeleteId(null)}
                                className="
            flex-1
            py-3
            rounded-2xl
            bg-gray-200
            font-semibold
          "
                            >
                                Annuler
                            </button>

                            <button
                                onClick={handleDelete}
                                className="
            flex-1
            py-3
            rounded-2xl
            bg-red-500
            text-white
            font-semibold
          "
                            >
                                Supprimer
                            </button>
                        </div>
                    </div>
                </div>
            )}



            {selectedItem && (
                <div
                    className="
            fixed
            inset-0
            bg-black/40
            backdrop-blur-sm
            flex
            items-center
            justify-center
            z-50
            p-4
        "
                >
                    <div
                        className="
                w-full
                max-w-md
                bg-white
                rounded-3xl
                p-6
                shadow-2xl
            "
                    >
                        {/* HEADER */}
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-2xl font-bold text-violet-700">
                                Détails client
                            </h2>

                            <button onClick={() => setSelectedItem(null)}>
                                <X size={26} />
                            </button>
                        </div>

                        {/* INFOS */}
                        <div className="space-y-3 text-gray-700">

                            <p><b>Nom :</b> {selectedItem.nom_client}</p>

                            <p><b>IMEI :</b> {selectedItem.IME_ODU}</p>

                            <p><b>Adresse :</b> {selectedItem.adresse}</p>

                            <p><b>Numéro :</b> {selectedItem.numero}</p>

                            <p><b>Date :</b> {selectedItem.dat}</p>

                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
"use client";

import {useEffect, useMemo, useState} from "react";
import { Plus, Pencil, Trash2, X, Search, Check } from "lucide-react";
import axios from "axios";

export default function RendezVous() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterLoading, setFilterLoading] = useState(false);
    const [selectedDate, setSelectedDate] = useState("");
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    const [form, setForm] = useState({
        nom: "",
        quartier: "",
        numero: "",
        date: "",
        fait: "non",
    });

    const getData2 = async () => {
        try {
            const response = await axios.get(`${apiUrl}/appointment/getAllAppointment.php`);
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
    const getData = async () => {

        try {
            setLoading(true);
            // date actuelle format YYYY-MM-DD
            const today = new Date().toLocaleDateString("en-CA");
         //   console.log(today);

            const formData = new FormData();

            formData.append("date", today);

            const response = await axios.post(
                `${apiUrl}/appointment/getAllAppointment.php`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
//console.log(response)
            if (
                response.data.data &&
                response.data.data.length > 0
            ) {

                setData(response.data.data);
                setLoading(false);

            } else {

                setData([]);
                setLoading(false);

            }

        } catch (error) {

            console.log(error);
            setData([]);
            setLoading(false);

        }
    };
    useEffect(() => {
        getData();
    }, []);
    useEffect(() => {

        setFilterLoading(true);

        const timeout = setTimeout(() => {
            setFilterLoading(false);
        }, 300);

        return () => clearTimeout(timeout);

    }, [search]);

    // FILTER
    // const filteredData = useMemo(() => {
    //
    //     const value = search.toLowerCase().replace(/\s/g, "");
    //
    //     return data.filter((item) =>
    //         item.Nom.toLowerCase().includes(value) ||
    //         item.Quartier.toLowerCase().includes(value) ||
    //         item.Num_client.toLowerCase().replace(/\s/g, "").includes(value)
    //     );
    //
    // }, [search, data]);

    const filteredData = useMemo(() => {

        const value = search.toLowerCase().replace(/\s/g, "");

        return data.filter((item) => {

            const matchSearch =
                item.Nom.toLowerCase().includes(value) ||
                item.Quartier.toLowerCase().includes(value) ||
                item.Num_client.toLowerCase().replace(/\s/g, "").includes(value);

            // filtre date
            const matchDate =
                !selectedDate || item.Dat === selectedDate;

            return matchSearch && matchDate;

        });

    }, [search, data, selectedDate]);

    // SAVE
    const handleSave = async () => {

        if (!form.nom || !form.quartier || !form.numero || !form.date )
            return;

        try {

            const formData = new FormData();

            formData.append("nom", form.nom);
            formData.append("quartier", form.quartier);
            formData.append("numero", form.numero);
            formData.append("dat", form.date);

            // =========================
            // UPDATE
            // =========================
            if (editId) {

                formData.append("id", editId);

                await axios.post(
                    `${apiUrl}/appointment/updateAppointment.php`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                setForm({
                    nom: "",
                    quartier: "",
                    numero: "",
                    date: "",
                    heure: "",
                    done: "non",
                });

                setEditId(null);
                setShowModal(false);
                await getData();

            }

                // =========================
                // ADD
            // =========================
            else {

                await axios.post(
                    `${apiUrl}/appointment/createNewAppointment.php`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
                setForm({
                    nom: "",
                    quartier: "",
                    numero: "",
                    date: "",
                    heure: "",
                    done: "non",
                });

                setEditId(null);
                setShowModal(false);

                await getData();

            }



        } catch (error) {
            console.log(error);
        }


    };

    // DELETE


    // TOGGLE STATUS
    const toggleDone = async (item) => {

        try {

            // inversion état
            const newStatus =
                item.Honore === "oui" ? "non" : "oui";

            // mise à jour visuelle immédiate
            setData((prev) =>
                prev.map((el) =>
                    el.id === item.id
                        ? { ...el, Honore: newStatus }
                        : el
                )
            );

            // envoi API
            const formData = new FormData();

            formData.append("id", item.id);
            formData.append("honore", newStatus);

            await axios.post(
                `${apiUrl}/appointment/updateHonoreAppointment.php`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            await getData();

        } catch (error) {
            console.log(error);
        }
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
                `${apiUrl}/appointment/deleteAppointment.php`,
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
            nom: item.Nom,
            quartier: item.Quartier,
            numero: item.Num_client,
            date: item.Dat,
        });
        setEditId(item.id);

        setShowModal(true);
    };


    const handleNumberOnly = (value) => {
        return value.replace(/[^0-9 /]/g, "");
    };
    useEffect(() => {

        setFilterLoading(true);

        const timeout = setTimeout(() => {
            setFilterLoading(false);
        }, 300);

        return () => clearTimeout(timeout);

    }, [search, selectedDate]);

    return (
        <div className="w-full">

            {/* HEADER */}
            {/*<div className="flex justify-between items-center mb-6">*/}
            {/* */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-white">
                    Rendez-vous
                </h1>

                <button
                    onClick={() => setShowModal(true)}
                    className="bg-white text-violet-700 px-4 py-2 rounded-xl font-semibold w-full md:w-auto"
                >
                    + Ajouter
                </button>
            </div>

            {/* SEARCH */}
            <div className="relative mb-6">
                <Search className="absolute left-3 top-3 text-violet-700"/>

                <input
                    className="  w-full
              py-4
              pl-12
              pr-4
              rounded-2xl
              bg-white/80
              outline-none
              shadow-lg"
                    placeholder="Recherche..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>


            <div className="flex flex-col md:flex-row gap-3 mb-6">

                <div className="relative flex-1">

                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="
                w-full
                py-4
                px-4
                rounded-2xl
                bg-white/80
                outline-none
                shadow-lg
            "
                    />

                </div>

                <div className="flex gap-3 w-full md:w-auto">

                    <button
                        onClick={() => {
                            const today = new Date()
                                .toLocaleDateString("en-CA");

                            setSelectedDate(today);
                        }}
                        className="
                flex-1 md:flex-none
                px-5
                py-4
                rounded-2xl
                bg-violet-700
                text-white
                font-semibold
                hover:scale-105
                transition
            "
                    >
                        Aujourd’hui
                    </button>

                    {selectedDate && (
                        <button
                            onClick={() => setSelectedDate("")}
                            className="
                    flex-1 md:flex-none
                    px-5
                    py-4
                    rounded-2xl
                    bg-red-500
                    text-white
                    font-semibold
                "
                        >
                            Reset
                        </button>
                    )}

                </div>

            </div>
            {/* TABLE */}
            <div className="w-full overflow-x-auto rounded-2xl bg-white/20">

                <div className="min-w-[900px]">

                    <table className="w-full text-white">

                        <thead>
                        <tr className="border-b border-white/20">
                            <th className="p-3 text-left">Nom</th>
                            <th className="p-3 text-left">Quartier</th>
                            <th className="p-3 text-left">Numéro</th>
                            <th className="p-3 text-left">Date</th>
                            <th className="p-3 text-center">Statut</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                        </thead>

                        <tbody>

                        {loading || filterLoading ? (

                            <tr>
                                <td colSpan="6" className="p-10 text-center">

                                    <div className="flex justify-center items-center">

                                        <div
                                            className="
                        w-10
                        h-10
                        border-4
                        border-white/30
                        border-t-white
                        rounded-full
                        animate-spin
                    "
                                        />

                                    </div>

                                </td>
                            </tr>

                        ) : filteredData.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="6"
                                    className="
                p-10
                text-center
                text-white
                text-lg
                font-semibold
            "
                                >
                                    Aucun rendez-vous aujourd’hui
                                </td>
                            </tr>

                        ) : (

                            filteredData.map(item => (
                                <tr key={item.id} className="border-b border-white/10">

                                    <td className="p-3">{item.Nom}</td>
                                    <td className="p-3">{item.Quartier}</td>
                                    <td className="p-3">{item.Num_client}</td>
                                    <td className="p-3">{item.Dat}</td>

                                    <td className="p-3 text-center">
                                        <button
                                            onClick={() => toggleDone(item)}
                                            className={`px-3 py-1 rounded-xl text-white transition ${
                                                item.Honore === "oui"
                                                    ? "bg-green-500"
                                                    : "bg-red-500"
                                            }`}
                                        >
                                            {item.Honore === "oui"
                                                ? "Honoré"
                                                : "En attente"}
                                        </button>
                                    </td>

                                    <td className="p-3">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => {
                                                    handleEdit(item)
                                                    setEditId(item.id);
                                                    setShowModal(true);
                                                }}
                                                className="bg-blue-500 p-2 rounded-xl"
                                            >
                                                <Pencil size={16}/>
                                            </button>

                                            <button
                                                onClick={() => setDeleteId(item.id)}
                                                className="bg-red-500 p-2 rounded-xl"
                                            >
                                                <Trash2 size={16}/>
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))

                        )}

                        </tbody>

                    </table>

                </div>

            </div>
            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex p-4 items-center justify-center">

                    <div className="bg-white p-6 rounded-2xl w-[400px]">

                        <div className="flex justify-between mb-4">
                            <h2 className="text-2xl font-sans text-violet-700">
                                {editId ? "Modifier" : "Ajouter"}
                            </h2>

                            <button onClick={() => {
                                setShowModal(false)

                                setForm({
                                    nom: "",
                                    imei: "",
                                    adresse: "",
                                    numero: "",
                                    date: "",
                                });

                            }}>
                                <X/>
                            </button>
                        </div>

                        <div className="space-y-3">
                            <div className="relative">

                                <input
                                    type="text"
                                    placeholder=" "
                                    value={form.nom}
                                    onChange={(e) => setForm({...form, nom: e.target.value})}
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
                                    value={form.quartier}
                                    onChange={(e) => setForm({...form, quartier: e.target.value})}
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
                                    Quartier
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


                            {/*<input type="date"*/}
                            {/*       className="w-full p-2 border rounded"*/}
                            {/*       value={form.date}*/}
                            {/*       onChange={(e) => setForm({...form, date: e.target.value})}*/}
                            {/*/>*/}


                            <button
                                onClick={handleSave}
                                className="w-full bg-violet-700 font-sans text-white p-3 rounded-xl"
                            >
                                Enregistrer
                            </button>

                        </div>
                    </div>

                </div>
            )}

            {/* DELETE */}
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

        </div>
    );
}
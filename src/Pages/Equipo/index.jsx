import { useEffect, useState } from 'react';
import Layout from '../../Components/Layout'

function EquipoView() {
    const [equipos, setEquipos ]= useState();

    useEffect(() => {
        populateWeatherData();
    }, []);

    const contents = equipos === undefined
        ? <p>Loading...</p>
        : <table className='border border-black'>
            <thead>
                <tr>
                    <th className='border border-black bg-teal-300 p-4'>Id Equipo</th>
                    <th className='border border-black bg-teal-300 p-4'>Descripcion</th>
                    <th className='border border-black bg-teal-300 p-4'>Codigo</th>
                    <th className='border border-black bg-teal-300 p-4'>Estado Equipo</th>
                </tr>
            </thead>
            <tbody>
                {equipos.map(equipo =>
                    <tr key={equipo.date}>
                        <td className='border border-zinc-400 text-center'>{equipo.idEquipo}</td>
                        <td className='border border-zinc-400 px-4'>{equipo.descripcion}</td>
                        <td className='border border-zinc-400 p-2'>{equipo.codigo}</td>
                        <td className='border border-zinc-400 text-center'>{equipo.idEstadoEquipo}</td>
                    </tr>
                )}
            </tbody>
        </table>;


        return (
            <Layout>
                {contents }
            </Layout>
        );
    

    async function populateWeatherData() {
        const response = await fetch('equipo');
        const data = await response.json();
        setEquipos(data);
    }
}

export default EquipoView;
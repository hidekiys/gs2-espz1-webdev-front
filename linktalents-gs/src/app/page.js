"use client";
import Header from "@/components/Header";
import Perfil from "@/components/Perfil";
import { ThemeSwitcher } from "@/components/theme-switcher";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export default function Home() {
	const [searchTerm, setSearchTerm] = useState("");
	const [profilesData, setProfilesData] = useState([]);

	useEffect(() => {
		axios
			.get("/data/perfis.json")
			.then((response) => {
				setProfilesData(response.data);
			})
			.catch((error) => {
				console.error("Erro ao tentar buscar perfis:", error);
				toast.error("Erro ao carregar perfis. Tente novamente mais tarde!");
			});
	}, []);

	const handleOnPesquisaChange = (value) => {
		setSearchTerm(value);
	};

	const filterProfiles = (data, search) => {
		if (!search) {
			return data;
		}

		const lowerCaseSearch = search.toLowerCase();

		return data.filter((profile) => {
			const matchNome = profile.nome.toLowerCase().includes(lowerCaseSearch);
			const matchCargo = profile.cargo.toLowerCase().includes(lowerCaseSearch);
			const matchSkills = profile.skills_principais.some((skill) =>
				skill.toLowerCase().includes(lowerCaseSearch)
			);
			const matchCity = profile.detalhes.pessoal_academico.telefone.includes(
				`(${lowerCaseSearch})`
			);
			return matchNome || matchCargo || matchSkills || matchCity;
		});
	};

	const filteredProfiles = useMemo(() => {
		return filterProfiles(profilesData, searchTerm);
	}, [searchTerm, profilesData]);

	return (
		<>
			<Header onPesquisaChange={handleOnPesquisaChange} />
			{profilesData.length === 0 ? (
				<div className="flex justify-center items-center h-[80vh]">
					<span className="text-foreground/50">Carregando perfis...</span>
				</div>
			) : filteredProfiles.length === 0 ? (
				<div className="flex justify-center items-center h-[80vh]">
					<span className="text-foreground/50">Nenhum perfil encontrado.</span>
				</div>
			) : (
				<main className="max-w-5xl mx-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredProfiles.map((profile) => (
						<Perfil key={profile.id} perfil={profile} />
					))}
				</main>
			)}
		</>
	);
}

"use client";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import Chat from "./Chat";
import { toast } from "sonner";

export default function Perfil({ perfil }) {
	const onRecommend = () => {
		toast.success("Perfil recomendado com sucesso!");
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					variant="outline"
					className={"flex h-36 justify-baseline cursor-pointer"}
				>
					<Avatar className={"w-20 h-20"}>
						<AvatarImage src={perfil.foto} />
						<AvatarFallback>
							{perfil.nome.substring(0, 2).toUpperCase()}
						</AvatarFallback>
					</Avatar>
					<div className="flex flex-col gap-2 items-start text-start">
						<Label>{perfil.nome}</Label>
						<Label className={"text-wrap"}>{perfil.cargo}</Label>
						<ul className="flex gap-1 flex-wrap">
							{perfil.skills_principais.map((skill, index) => (
								<Badge key={index}>{skill}</Badge>
							))}
						</ul>
					</div>
				</Button>
			</DialogTrigger>
			<DialogContent
				className="
          max-h-[90vh] 
          overflow-y-auto 
          md:max-w-xl 
          md:max-h-[80vh]
        "
			>
				<DialogHeader>
					<DialogTitle
						className={"flex flex-col items-center gap-2 justify-center"}
					>
						<Avatar className={"w-20 h-20"}>
							<AvatarImage src={perfil.foto} />
							<AvatarFallback>
								{perfil.nome.substring(0, 2).toUpperCase()}
							</AvatarFallback>
						</Avatar>

						<Label>{perfil.nome}</Label>
						<Label className={"text-wrap"}>{perfil.cargo}</Label>
					</DialogTitle>
					<DialogDescription className={" mt-3 flex justify-center gap-1"}>
						{perfil.skills_principais.map((skill, index) => (
							<Badge key={index}>{skill}</Badge>
						))}
					</DialogDescription>
				</DialogHeader>

				<div className="p-5 border rounded-xl gap-2 flex flex-col text-sm md:text-md">
					<Label className="font-bold text-lg">Contato</Label>
					<ul className="mt">
						<li>
							<strong>Telefone:</strong>{" "}
							{perfil.detalhes.pessoal_academico.telefone}
						</li>
						<li>
							<strong>Email:</strong> {perfil.detalhes.pessoal_academico.email}
						</li>
						<li>
							<strong>Formação Acadêmica:</strong>{" "}
							{perfil.detalhes.pessoal_academico.formacao}
						</li>
					</ul>
				</div>
				<div className="p-5 border rounded-xl gap-2 flex flex-col">
					<Label className="font-bold text-lg">
						Experiências e habilidades
					</Label>
					<ul className="flex flex-col items-baseline gap-2">
						<li>
							<strong>Experiencia:</strong>{" "}
							{perfil.detalhes.experiencias_habilidades.experiencia}
						</li>
						<li>
							<strong>Habilidades técnicas:</strong>{" "}
							{
								<ul className="flex gap-1 flex-wrap">
									{perfil.detalhes.experiencias_habilidades.habilidades_tecnicas.map(
										(h, index) => (
											<Badge key={index}>{h}</Badge>
										)
									)}
								</ul>
							}
						</li>
						<li>
							<strong>Ferramentas:</strong>{" "}
							{
								<ul className="flex gap-1 flex-wrap">
									{perfil.detalhes.experiencias_habilidades.ferramentas.map(
										(f, index) => (
											<Badge key={index}>{f}</Badge>
										)
									)}
								</ul>
							}
						</li>
					</ul>
				</div>
				<div className="p-5 border rounded-xl gap-2 flex flex-col">
					<Label className="font-bold text-lg">Softskills e Hobbies</Label>
					<ul className="flex flex-col items-baseline gap-2">
						<li>
							<strong>Softkills:</strong>{" "}
							{
								<ul className="flex gap-1 flex-wrap">
									{perfil.detalhes.soft_skills_hobbies.soft_skills.map(
										(s, index) => (
											<Badge key={index}>{s}</Badge>
										)
									)}
								</ul>
							}
						</li>
						<li>
							<strong>Hobbies:</strong>{" "}
							{
								<ul className="flex gap-1 flex-wrap">
									{perfil.detalhes.soft_skills_hobbies.hobbies.map(
										(h, index) => (
											<Badge key={index}>{h}</Badge>
										)
									)}
								</ul>
							}
						</li>
					</ul>
				</div>
				<div className="p-5 border rounded-xl gap-2 flex flex-col">
					<Button onClick={() => onRecommend()} className={"cursor-pointer"}>
						Recomendar Perfil
					</Button>
					<Chat perfil={perfil} />
				</div>
			</DialogContent>
		</Dialog>
	);
}

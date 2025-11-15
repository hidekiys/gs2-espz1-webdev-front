"use client";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";

export default function Perfil({ perfil }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline" className={"flex h-36 justify-baseline"}>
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
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{perfil.nome}</DialogTitle>
					<DialogDescription>{perfil.cargo}</DialogDescription>
				</DialogHeader>
			</DialogContent>
		</Dialog>
	);
}

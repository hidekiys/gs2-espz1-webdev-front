"use client";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupText,
	InputGroupTextarea,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

export default function Header({ onPesquisaChange }) {
	return (
		<header className="w-full sticky top-0 bg-white/50 dark:bg-foreground/10 backdrop-blur-md z-50 flex flex-col p-5 gap-3 items-center md:flex-row md:justify-between">
			<div className="text-xl font-bold text-foreground">LinkTalents</div>
			<InputGroup className={"w-full md:w-1/2 lg:w-1/3"}>
				<InputGroupInput
					placeholder="Pesquise nome, cargo ou skill..."
					onChange={(e) => onPesquisaChange(e.target.value)}
				/>
				<InputGroupAddon>
					<Search />
				</InputGroupAddon>
			</InputGroup>
		</header>
	);
}

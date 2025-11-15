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
		<header className="w-full sticky top-0 bg-white/50 dark:bg-foreground/10 backdrop-blur-md z-50 flex flex-col p-5 gap-3 items-center">
			<div className="text-xl font-bold text-foreground">LinkTalents</div>
			<InputGroup className={"w-full"}>
				<InputGroupInput
					placeholder="Pesquise..."
					onChange={(e) => onPesquisaChange(e.target.value)}
				/>
				<InputGroupAddon>
					<Search />
				</InputGroupAddon>
			</InputGroup>
		</header>
	);
}

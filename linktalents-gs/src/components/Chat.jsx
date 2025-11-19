"use client";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupTextarea,
} from "@/components/ui/input-group";
import { Button } from "./ui/button";
import { useState } from "react";
import { ArrowUpIcon } from "lucide-react";

export default function Chat({ perfil }) {
	const [mensagens, setMensagens] = useState([]);
	const [novaMensagem, setNovaMensagem] = useState("");

	const enviarMensagem = () => {
		if (novaMensagem.trim() !== "") {
			setMensagens([...mensagens, novaMensagem]);
			setNovaMensagem("");
		}
	};

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button className={"cursor-pointer"}>Enviar Mensagem</Button>
			</SheetTrigger>
			<SheetContent>
				<SheetHeader>
					<SheetTitle>Chat</SheetTitle>
					<SheetDescription>Chat com {perfil.nome} aqui.</SheetDescription>
				</SheetHeader>
				<div className="flex h-full flex-col justify-end w-full">
					<div className="max-h-[75vh] p-3 flex flex-col gap-2 overflow-x-hidden overflow-y-auto">
						{mensagens.map((msg, index) => (
							<p
								key={index}
								className="p-3 
                    bg-foreground 
                    rounded-xl 
                    text-background 
                    text-xs 
                    h-auto
                    max-w-1/2 
                    self-end 
                    whitespace-normal  
                    break-words"
							>
								{msg}
							</p>
						))}
					</div>
					<InputGroup>
						<InputGroupTextarea
							placeholder="Insira sua mensagem..."
							value={novaMensagem}
							onChange={(e) => setNovaMensagem(e.target.value)}
						/>
						<InputGroupAddon className={"mr-4"} align="end">
							<InputGroupButton
								variant="default"
								className="rounded-full hover:cursor-pointer"
								size="icon-xs"
								onClick={enviarMensagem}
							>
								<ArrowUpIcon />
								<span className="sr-only">Enviar</span>
							</InputGroupButton>
						</InputGroupAddon>
					</InputGroup>
				</div>

				<SheetFooter>
					<SheetClose asChild>
						<Button variant="secondary" className={"cursor-pointer"}>
							Fechar
						</Button>
					</SheetClose>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}

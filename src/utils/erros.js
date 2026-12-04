export class ErroDeValidacao extends Error {
    constructor(mensagem, status = 404) {
        super(mensagem);
        this.status = status;
    }
}

import { Request, Response } from "express";
import * as yup from "yup";
import { validation } from "../../shared/middlewares";
import { StatusCodes } from "http-status-codes";
import { createCidade } from "../../database";


export interface ICidade {
  nome: string;
}

export const createValidation = validation((getSchema) => ({
  body: getSchema<ICidade>(yup.object().shape({
      nome: yup.string().required().min(3),
    })),
}));

export const create = async (req: Request<{}, {}, ICidade>, res: Response) => {
  const cidade = createCidade(req.body.nome);
  return res.status(StatusCodes.CREATED).json(cidade.id);
};

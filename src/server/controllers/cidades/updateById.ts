import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import * as yup from 'yup';
import { validation } from '../../shared/middlewares';
import { updateCidadeById } from '../../database';


export interface IParamProps {
  id?: number;
}

export interface IBodyProps {
  nome: string;
}

export const updateByIdValidation = validation(getSchema => ({
  body: getSchema<IBodyProps>(yup.object().shape({
    nome: yup.string().required().min(3),
  })),
  params: getSchema<IParamProps>(yup.object().shape({
    id: yup.number().integer().required().moreThan(0),
  })),
}));

export const updateById = async (req: Request<IParamProps, {}, IBodyProps>, res: Response) => {
  const updated = updateCidadeById(Number(req.params.id), req.body.nome);
  if (!updated) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      errors: { default: 'Cidade não encontrada' },
    });
  }

  return res.status(StatusCodes.NO_CONTENT).send();
};
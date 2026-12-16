import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import * as yup from 'yup';
import { validation } from '../../shared/middlewares';
import { getCidadeById } from '../../database';


export interface IParamProps {
  id?: number | undefined;
}

export const getByIdValidation = validation(getSchema => ({
  params: getSchema<IParamProps>(yup.object().shape({
    id: yup.number().integer().required().moreThan(0),
  })),
}));

export const getById = async (req: Request<IParamProps>, res: Response) => {
  const cidade = getCidadeById(Number(req.params.id));
  if (!cidade) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      errors: { default: 'Cidade não encontrada' },
    });
  }

  return res.status(StatusCodes.OK).json(cidade);
};
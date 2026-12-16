import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import * as yup from 'yup';
import { validation } from '../../shared/middlewares';
import { deleteCidadeById } from '../../database';


export interface IParamProps {
  id?: number | undefined;
}

export const deleteByIdValidation = validation(getSchema => ({
  params: getSchema<IParamProps>(yup.object().shape({
    id: yup.number().integer().required().moreThan(0),
  })),
}));

export const deleteById = async (req: Request<IParamProps>, res: Response) => {
  const deleted = deleteCidadeById(Number(req.params.id));
  if (!deleted) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      errors: { default: 'Cidade não encontrada' },
    });
  }

  return res.status(StatusCodes.NO_CONTENT).send();
};
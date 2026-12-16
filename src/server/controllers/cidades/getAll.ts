import { Request, Response } from "express";
import * as yup from "yup";
import { validation } from "../../shared/middlewares";
import { StatusCodes } from "http-status-codes";
import { getCidades } from "../../database";


export interface IQueryProps {
  page?: number | undefined;
  limit?: number | undefined;
  filter?: string | undefined;
}

export const getAllValidation = validation((getSchema) => ({
  query: getSchema<IQueryProps>(yup.object().shape({
    page: yup.number().optional().moreThan(0),
    limit: yup.number().optional().moreThan(0),
    filter: yup.string().optional(),
  })),
}));

export const getAll = async (req: Request<{}, {}, {}, IQueryProps>, res: Response) => {
  const allCidades = getCidades();
  const filter = req.query.filter;
  const filteredCidades = filter
    ? allCidades.filter((cidade) =>
        cidade.nome.toLocaleLowerCase().includes(filter.toLocaleLowerCase()),
      )
    : allCidades;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? (filteredCidades.length || 1));
  const start = (page - 1) * limit;

  res.setHeader("x-total-count", filteredCidades.length);
  return res.status(StatusCodes.OK).json(filteredCidades.slice(start, start + limit));
};
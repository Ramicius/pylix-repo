import { Types } from "mongoose";
import Coin from "../modules/coin/coin.model";

export async function assertCoinOwnership(coinId: string, companyId: string) {
  const coin = await Coin.findById(coinId);
  if (!coin) {
    throw { statusCode: 404, message: "Coin not found" };
  }
  if (String(coin.companyId) !== companyId) {
    throw { statusCode: 403, message: "Coin does not belong to this company" };
  }
  return coin;
}

export function companyObjectId(companyId: string) {
  return new Types.ObjectId(companyId);
}

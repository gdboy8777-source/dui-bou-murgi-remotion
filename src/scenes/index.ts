import {shots1} from "./shots1";
import {shots2} from "./shots2";
import type {Shot} from "../ui/Film";
export const SHOTS: Shot[] = [...shots1, ...shots2].sort((a, b) => a.a - b.a);

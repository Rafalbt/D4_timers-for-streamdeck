import streamDeck from "@elgato/streamdeck";
import { WorldBossAction } from "./actions/worldBossAction.js";
import { HelltideAction }  from "./actions/helltideAction.js";

streamDeck.actions.registerAction(new WorldBossAction());
streamDeck.actions.registerAction(new HelltideAction());

streamDeck.connect();

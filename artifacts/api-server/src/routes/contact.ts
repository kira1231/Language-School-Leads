import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { contactsTable } from "@workspace/db";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const parseResult = SubmitContactBody.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({ error: "Neplatné údaje ve formuláři." });
      return;
    }

    const { name, email, phone, language, message } = parseResult.data;

    await db.insert(contactsTable).values({
      name,
      email,
      phone: phone ?? null,
      language,
      message: message ?? null,
    });

    logger.info({ name, email, language }, "New contact form submission");

    const response = SubmitContactResponse.parse({
      success: true,
      message: "Děkujeme! Ozveme se vám do 24 hodin.",
    });

    res.json(response);
  } catch (err) {
    logger.error({ err }, "Error saving contact form");
    res.status(500).json({ error: "Něco se pokazilo. Zkuste to prosím znovu." });
  }
});

export default router;

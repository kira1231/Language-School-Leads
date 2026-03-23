import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leadsTable } from "@workspace/db";
import { SubmitLeadBody, SubmitLeadResponse } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

async function sendTelegramMessage(text: string): Promise<void> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chatId = process.env["TELEGRAM_CHAT_ID"];

  if (!token || !chatId) {
    logger.warn("TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set — skipping Telegram notification");
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Telegram API error ${response.status}: ${body}`);
  }
}

router.post("/lead", async (req, res) => {
  try {
    const parseResult = SubmitLeadBody.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({ error: "Neplatné údaje ve formuláři." });
      return;
    }

    const { name, contact, language, page, pageUrl } = parseResult.data;

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact) {
      res.status(400).json({ error: "Jméno a kontakt jsou povinné." });
      return;
    }

    // Save to database
    await db.insert(leadsTable).values({
      name: trimmedName,
      contact: trimmedContact,
      language: language ?? "neznámý",
      page: page ?? "neznámá",
      pageUrl: pageUrl ?? null,
    });

    // Send Telegram notification (non-blocking — failure doesn't crash the request)
    const now = new Date().toLocaleString("cs-CZ", {
      timeZone: "Europe/Prague",
      dateStyle: "short",
      timeStyle: "short",
    });

    const telegramText =
      `<b>🔔 Nová poptávka z webu</b>\n\n` +
      `<b>Jméno:</b> ${trimmedName}\n` +
      `<b>Kontakt:</b> ${trimmedContact}\n` +
      `<b>Jazyk/stránka:</b> ${language} (${page})\n` +
      `<b>Stránka URL:</b> ${pageUrl ?? "neznámá"}\n` +
      `<b>Čas:</b> ${now}`;

    try {
      await sendTelegramMessage(telegramText);
      logger.info({ name: trimmedName, page, language }, "Telegram notification sent");
    } catch (telegramErr) {
      // Log but don't fail the response
      logger.error({ err: telegramErr }, "Failed to send Telegram notification");
    }

    const response = SubmitLeadResponse.parse({
      success: true,
      message: "Děkujeme! Ozveme se vám co nejdříve.",
    });

    res.json(response);
  } catch (err) {
    logger.error({ err }, "Error processing lead form");
    res.status(500).json({ error: "Něco se nepodařilo. Zkuste to prosím znovu nebo nám napište na WhatsApp." });
  }
});

export default router;

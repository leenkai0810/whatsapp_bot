const express = require("express");

const router = express.Router();

const pool = require("../db");

const sessions = require("../utils/sessions");

const { sendMessage } = require("../services/evolution");

const messages = require("../utils/messages.json");

router.post("/", async (req, res) => {

  try {

    console.log(JSON.stringify(req.body, null, 2));

    const number = req.body.data.key.remoteJid;

    const message =
      req.body.data.message?.conversation ||
      req.body.data.message?.extendedTextMessage?.text;

    if (!message) {
      return res.sendStatus(200);
    }

    // IGNORE BOT'S OWN MESSAGES
    if (req.body.data.key.fromMe) {
      return res.sendStatus(200);
    }

    // START SESSION
    if (!sessions[number]) {

      sessions[number] = {
        step: "name",
      };

      await sendMessage(
        number,
        messages.welcome
      );

      return res.sendStatus(200);
    }

    const user = sessions[number];

    // STEP NAME
    if (user.step === "name") {

      user.full_name = message;

      user.step = "vehicle_type";

      await sendMessage(
        number,
        messages.vehicle_type
      );

      return res.sendStatus(200);
    }

    // STEP VEHICLE TYPE
    if (user.step === "vehicle_type") {

      user.vehicle_type = message;

      user.step = "insurance_type";

      await sendMessage(
        number,
        messages.insurance_type
      );

      return res.sendStatus(200);
    }

    // STEP INSURANCE TYPE
    if (user.step === "insurance_type") {

      user.insurance_type = message;

      user.step = "brand_new";

      await sendMessage(
        number,
        messages.brand_new
      );

      return res.sendStatus(200);
    }

    // STEP BRAND NEW
    if (user.step === "brand_new") {

      user.brand_new = message;

      user.step = "armored";

      await sendMessage(
        number,
        messages.armored
      );

      return res.sendStatus(200);
    }

    // STEP ARMORED
    if (user.step === "armored") {

      user.armored = message;

      user.step = "young_drivers";

      await sendMessage(
        number,
        messages.young_drivers
      );

      return res.sendStatus(200);
    }

    // STEP YOUNG DRIVERS
    if (user.step === "young_drivers") {

      user.young_drivers = message;

      user.step = "plate_question";

      await sendMessage(
        number,
        messages.plate_question
      );

      return res.sendStatus(200);
    }

    // STEP PLATE QUESTION
    if (user.step === "plate_question") {

      if (message.toLowerCase() !== "no") {

        user.plate = message;

        user.step = "zipcode";

        await sendMessage(
          number,
          messages.zipcode
        );

      } else {

        user.step = "make";

        await sendMessage(
          number,
          messages.make
        );
      }

      return res.sendStatus(200);
    }

    // STEP MAKE
    if (user.step === "make") {

      user.make = message;

      user.step = "model";

      await sendMessage(
        number,
        messages.model
      );

      return res.sendStatus(200);
    }

    // STEP MODEL
    if (user.step === "model") {

      user.model = message;

      user.step = "year";

      await sendMessage(
        number,
        messages.year
      );

      return res.sendStatus(200);
    }

    // STEP YEAR
    if (user.step === "year") {

      user.year = message;

      user.step = "version";

      await sendMessage(
        number,
        messages.version
      );

      return res.sendStatus(200);
    }

    // STEP VERSION
    if (user.step === "version") {

      user.version = message;

      user.step = "zipcode";

      await sendMessage(
        number,
        messages.zipcode
      );

      return res.sendStatus(200);
    }

    // STEP ZIPCODE
    if (user.step === "zipcode") {

      user.zipcode = message;

      user.step = "garage";

      await sendMessage(
        number,
        messages.garage
      );

      return res.sendStatus(200);
    }

    // STEP GARAGE
    if (user.step === "garage") {

      user.garage = message;

      user.step = "usage";

      await sendMessage(
        number,
        messages.usage
      );

      return res.sendStatus(200);
    }

    // STEP USAGE
    if (user.step === "usage") {

      user.usage_type = message;

      user.step = "plan";

      await sendMessage(
        number,
        messages.plan
      );

      return res.sendStatus(200);
    }

    // STEP PLAN
    if (user.step === "plan") {

      let selectedPlan = "";

      if (message.trim() === "1") {
        selectedPlan = "Silver";
      }

      if (message.trim() === "2") {
        selectedPlan = "Gold";
      }

      if (message.trim() === "3") {
        selectedPlan = "Diamond";
      }

      user.selected_plan = selectedPlan;

      // SAVE TO DATABASE
      await pool.query(
        `
        INSERT INTO leads(
          full_name,
          phone,
          vehicle_type,
          insurance_type,
          brand_new,
          armored,
          young_drivers,
          plate,
          make,
          model,
          year,
          version,
          zipcode,
          garage,
          usage_type,
          selected_plan
        )
        VALUES(
          $1,$2,$3,$4,$5,$6,$7,$8,
          $9,$10,$11,$12,$13,$14,$15,$16
        )
        `,
        [
          user.full_name,
          number,
          user.vehicle_type,
          user.insurance_type,
          user.brand_new,
          user.armored,
          user.young_drivers,
          user.plate || "",
          user.make || "",
          user.model || "",
          user.year || "",
          user.version || "",
          user.zipcode,
          user.garage,
          user.usage_type,
          selectedPlan
        ]
      );

      // SEND PLAN CONFIRMATION
      await sendMessage(
        number,
        `✅ Plan Selected: ${selectedPlan}

Thank you ${user.full_name}!

Here is the pricing table:
https://drive.google.com/file/d/16XyEbzXvhZ5vh0szpDakRVAHdqJVoB-T/view

Contract signing link will be sent shortly.

Tracker installation scheduling will be arranged by our team shortly.`
      );

      delete sessions[number];

      return res.sendStatus(200);
    }

    res.sendStatus(200);

  } catch (err) {

    console.log(err.message);

    res.sendStatus(500);
  }
});

module.exports = router;
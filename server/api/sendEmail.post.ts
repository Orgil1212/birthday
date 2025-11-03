import { defineEventHandler, readBody, createError } from 'h3'
import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { yourName, friendName, friendEmail } = body

  // ℹ️ Арга хэмжээний мэдээлэл (EVENT DETAILS)
  const eventName = '3-НЭГДЭЛ: CYBER NIGHT!'
  const eventDate = '2025 оны 11-р сарын 29 (Бямба гараг)'
  const eventTime = '20:00 цагаас'
  const eventLocation = '[Хаяг RSVP баталгаажсаны дараа DM-ээр илгээгдэнэ]' // Кодын загвар дээрх хаягийг ашиглав

  if (!yourName || !friendName || !friendEmail) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Бүх талбарыг бөглөнө үү.'
    })
  }

  const config = useRuntimeConfig()

  // ✉️ Тээвэр (Transporter)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: config.emailUser,
      pass: config.emailPass
    }
  })

  try {
    // 1️⃣ Чамд (илгээгчид) ирэх имэйл (Хэвээр)
    await transporter.sendMail({
      from: config.emailUser,
      to: config.emailUser,
      subject: `🎉 Шинэ урилга (${eventName}) илгээгдлээ!`,
      text: `
Та дараах урилгыг илгээлээ:

Таны нэр: ${yourName}
Найзын нэр (Тэмдэглэж буй): ${friendName}
Найзын имэйл: ${friendEmail}
      `
    })

    // 2️⃣ Найз руу илгээх имэйл (Шинэчилсэн)
    await transporter.sendMail({
      from: config.emailUser,
      to: friendEmail,
      subject: `🥳 ${eventName} үдэшлэгийн урилга хүлээн авлаа!`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background-color: #f7f7f7; color: #333;">
          <h2 style="color: #9933cc;">Сайн уу, ${friendName}!</h2>
          <p style="font-size: 16px;">
            ${yourName} танд **${eventName}** төрсөн өдрийн үдэшлэгийн урилга илгээлээ 🎉.
          </p>
          
          <div style="margin: 20px 0; padding: 15px; border-left: 5px solid #ff69b4; background-color: #ffffff; border-radius: 5px;">
            <p style="margin: 0 0 8px 0; color: #9933cc; font-weight: bold;">📅 ХЭЗЭЭ:</p>
            <p style="margin: 0 0 12px 0; font-size: 15px;">${eventDate}</p>

            <p style="margin: 0 0 8px 0; color: #9933cc; font-weight: bold;">🕒 ЦАГ:</p>
            <p style="margin: 0 0 12px 0; font-size: 15px;">${eventTime}</p>

            <p style="margin: 0 0 8px 0; color: #9933cc; font-weight: bold;">📍 ХААНА:</p>
            <p style="margin: 0; font-size: 15px; color: #cc33cc;">${eventLocation}</p>
          </div>

          <p style="margin-top: 20px; font-weight: bold;">
            Урилга хүлээн авсанд баярлалаа! Үдэшлэг дээр уулзацгаая!
          </p>
          
          <hr style="margin-top: 24px; border: 0; border-top: 1px solid #ddd;" />
          <p style="font-size: 12px; color: #888;">
            Энэхүү имэйл автоматаар илгээгдсэн тул хариу илгээх шаардлагагүй.
          </p>
        </div>
      `
    })

    return { success: true, message: 'Хоёр имэйл амжилттай илгээгдлээ!' }
  } catch (error) {
    console.error('Имэйл илгээхэд алдаа:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Имэйл илгээхэд алдаа гарлаа'
    })
  }
})
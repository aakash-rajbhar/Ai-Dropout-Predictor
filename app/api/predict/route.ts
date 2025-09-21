import { NextRequest, NextResponse } from "next/server";
import { spawn } from "child_process";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // body should be the form fields as per the model
    const result = await new Promise((resolve, reject) => {
      const py = spawn("python", [
        "predict_dropout_api.py",
        JSON.stringify(body),
      ]);
      let data = "";
      let error = "";
      py.stdout.on("data", (chunk) => {
        data += chunk;
        console.log("[PYTHON STDOUT]", chunk.toString());
      });
      py.stderr.on("data", (chunk) => {
        error += chunk;
        console.error("[PYTHON STDERR]", chunk.toString());
      });
      py.on("close", (code) => {
        console.log(`[PYTHON EXIT] code: ${code}`);
        if (code === 0) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            console.error("[PYTHON PARSE ERROR]", e, data);
            reject("Invalid response from model");
          }
        } else {
          console.error("[PYTHON ERROR]", error);
          reject(error || "Prediction failed");
        }
      });
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: e?.toString() || "Unknown error" },
      { status: 500 }
    );
  }
}

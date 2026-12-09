
"use client";

import { useState } from "react";
import { claimCode, confirmCopy } from "@/lib/api";
import { Copy, Gift, Check } from "lucide-react";

export default function ClaimForm() {
  const [fandom, setFandom] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");

  const [loading, setLoading] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  // ====================================================
  // CLAIM CODE - TEMPORARY RESERVATION
  // ====================================================

  async function handleClaim() {
    if (!fandom.trim()) {
      alert("Vui lòng nhập tên Threads/Fandom.");
      return;
    }

    if (loading || copying || (code && !copied)) {
      return;
    }

    setLoading(true);

    try {
      console.log("[CLAIM] Requesting code...");

      const result = await claimCode(fandom.trim());

      console.log("[CLAIM] API response:", result);

      if (!result.success) {
        alert(result.message || "Không thể nhận code.");
        return;
      }

      if (!result.code || !result.token) {
        console.error("[CLAIM] Missing code or token:", result);

        alert("Máy chủ không trả về đầy đủ thông tin code.");
        return;
      }

      // Save temporary reservation
      setCode(result.code);
      setToken(result.token);
      setCopied(false);

      // Clear input after successful reservation
      setFandom("");

      console.log("[CLAIM] Code reserved successfully.");

    } catch (err) {
      console.error("[CLAIM] Error:", err);

      alert("Không thể kết nối tới máy chủ.");

    } finally {
      setLoading(false);
    }
  }

  // ====================================================
  // COPY CODE
  // ====================================================

  async function copyToClipboard(text: string) {
    // Modern Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // Fallback for browsers without Clipboard API
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    const successful = document.execCommand("copy");

    document.body.removeChild(textarea);

    if (!successful) {
      throw new Error("Clipboard copy failed.");
    }
  }

  // ====================================================
  // COPY CODE + CONFIRM WITH GOOGLE SHEETS
  // ====================================================

  async function copyCode() {
    if (!code || !token || copying || copied) {
      return;
    }

    setCopying(true);

    try {
      // STEP 1: COPY CODE

      console.log("[COPY] Starting clipboard operation...");

      await copyToClipboard(code);

      console.log("[COPY] Clipboard operation successful.");

      // STEP 2: CONFIRM COPY WITH GOOGLE APPS SCRIPT

      console.log("[CONFIRM] Sending token:", token);

      const result = await confirmCopy(token);

      console.log("[CONFIRM] API response:", result);

      // STEP 3: CHECK SERVER RESPONSE

      if (!result || result.success !== true) {
        console.error("[CONFIRM] Confirmation failed:", result);

        alert(
          result?.message ||
          "Đã copy code nhưng chưa thể xác nhận trên hệ thống. Vui lòng thử lại."
        );

        return;
      }

      // STEP 4: UPDATE UI ONLY AFTER SERVER CONFIRMATION

      setCopied(true);

      console.log("[CONFIRM] Code successfully confirmed.");

      // Refresh FanWall
      window.dispatchEvent(new Event("claim-success"));

      // Thank-you message
     // alert("Cảm ơn bạn đã nhận iTunes Code! 💗");

    } catch (err) {
      console.error("[COPY/CONFIRM] Error:", err);

      alert(
        "Đã xảy ra lỗi khi copy hoặc xác nhận code. Vui lòng thử lại."
      );

    } finally {
      setCopying(false);
    }
  }

  // ====================================================
  // UI
  // ====================================================

  return (
    <div className="mx-auto w-full max-w-3xl rounded-3xl border border-[#66303d] bg-[#2b1a20] p-5 shadow-xl shadow-black/20 md:p-6">

      {/* TITLE */}

      <div className="mb-6 flex items-center justify-center gap-3">
        <Gift
          size={24}
          strokeWidth={2}
          className="text-[#d68a9a]"
        />

        <h2 className="text-xl font-bold text-[#f3e7e9] md:text-2xl">
          Nhận iTunes Code
        </h2>
      </div>

      {/* TWO COLUMNS */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* LEFT - FORM */}

        <div className="h-[230px] rounded-2xl border border-[#66303d] bg-[#321d24] p-4">

          <div className="space-y-4">

            {/* NAME / FANDOM */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#d8c5c9]">
                Tên bạn/Tên Fandom
              </label>

              <input
                type="text"
                value={fandom}
                onChange={(e) => setFandom(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading && !copying) {
                    handleClaim();
                  }
                }}
                placeholder="Tên bạn/Tên Fandom"
                disabled={loading || copying || (!!code && !copied)}
                className="w-full rounded-xl border border-[#713746] bg-[#24151a] px-3.5 py-3 text-sm text-[#f5e8eb] outline-none transition placeholder:text-[#aa8c94] focus:border-[#c52f52] focus:ring-1 focus:ring-[#c52f52] disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* CLAIM BUTTON */}

            <button
              type="button"
              onClick={handleClaim}
              disabled={loading || copying || (!!code && !copied)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c52f52] py-3.5 text-sm font-bold text-white transition hover:bg-[#d63b5d] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Gift size={18} />

              {loading
                ? "Đang lấy code..."
                : code && !copied
                ? "Bấm vào mục 'Copy Code' để hệ thống ghi nhận"
                : "Nhận iTunes Code"}
            </button>

          </div>
        </div>

        {/* RIGHT - CODE */}

        <div className="h-[230px] rounded-2xl border border-[#66303d] bg-[#321d24] p-4">

          {code ? (

            <div className="flex h-full flex-col">

              {/* CODE TITLE */}

              <p className="mb-3 text-sm font-semibold text-[#d8c5c9]">
                🎁 CODE CỦA BẠN
              </p>

              {/* CODE */}

              <div className="rounded-xl border border-[#5c2a36] bg-[#211217] p-4">
                <p className="break-all text-center font-mono text-lg font-bold tracking-widest text-[#f0dfe3]">
                  {code}
                </p>
              </div>

              {/* COPY BUTTON */}

              <button
                type="button"
                onClick={copyCode}
                disabled={copying || copied}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white transition ${
                  copied
                    ? "bg-[#5c2634]"
                    : "bg-[#32171e] hover:bg-[#47202a]"
                } disabled:cursor-not-allowed disabled:opacity-70`}
              >
                {copied ? (
                  <Check size={17} />
                ) : (
                  <Copy size={17} />
                )}

                {copying
                  ? "Đang xác nhận..."
                  : copied
                  ? "Đã sao chép & ghi nhận"
                  : "Copy Code"}
              </button>

              {/* SUCCESS MESSAGE */}

              {copied && (
                <p className="mt-2 text-center text-xs text-[#d68a9a]">
                  Cảm ơn bạn đã nhận code! 💗
                </p>
              )}

            </div>

          ) : (

            /* EMPTY STATE */

            <div className="flex h-full items-center justify-center text-center text-[#927b81]">

              <div>
                <Gift
                  size={30}
                  className="mx-auto mb-3 opacity-50"
                />

                <p className="text-sm leading-6">
                  Code của bạn sẽ xuất hiện ở đây
                  <br />
                  sau khi bấm nhận code.
                </p>
              </div>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

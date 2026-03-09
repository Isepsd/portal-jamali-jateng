import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAllByPath,putByPath } from "@app/services/main.service";
import JqxSwitchButton from "jqwidgets-scripts/jqwidgets-react-tsx/jqxswitchbutton";

interface SwitchModeAPKTProps {
  baseUrl: string; // Contoh: API_PATH().apkt.trans_jar
  onModeChange: (value: string) => void; // Tambahkan props ini
}

const SwitchModeAPKT: React.FC<SwitchModeAPKTProps> = ({ baseUrl,onModeChange  }) => {
  const [checked, setChecked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const sc = axios.CancelToken.source();

  // Mengambil mode awal dari API
  useEffect(() => {
    const getModeAPKT = async () => {
      try {
        const params = {
          id:'1d0b3bf6-f5cc-4b53-b94a-7c1bbeefc160',
          page: -1,
          limit: -1,
        //   id_pusat: "a01b7809-0e38-45bf-849f-244e72bd4e13",
        //   day_after: "2025-03-03",
        //   day_before: "2025-03-04",
        };

        const response: any = await getAllByPath(baseUrl, params, sc.token);
        const { results } = response;
        if (results && results.length > 0) {
          // const modeValue = results[0].value;
          // // Jika modeValue tidak null, set checked true, jika null atau 0, false
          // setChecked(modeValue ? true : false);
          const modeValue = results[0].value;
          setChecked(modeValue === "OTOMATIS"); // Jika "OTOMATIS", checked=true, selain itu false
          onModeChange(modeValue); // Kirim nilai ke parent
        } else {
          setChecked(false);
          onModeChange("MANUAL"); // Default MANUAL
        }
      } catch (error) {
        console.error("Error fetching mode:", error);
        setChecked(false);
        onModeChange("MANUAL");
      } finally {
        setLoading(false);
      }
    };

    getModeAPKT();
  }, [baseUrl]);

  // // Fungsi untuk mengubah mode ke API
  // const handleChange = async (event: any) => {
  //   // event.args.checked berisi nilai boolean dari switch
  //   const newChecked = event.args.checked;
  //   setChecked(newChecked);

  //   // Misal: saat switch aktif (checked=true) dikirim nilai 0, dan sebaliknya
  //   // const payload = { value: newChecked ? 0 : 1 };
  //   const payload = { value: newChecked ? "OTOMATIS" : "MANUAL" };

  //   try {
  //     // await axios.post(`${baseUrl}/set_mode_apkt`, payload, {
  //     //   // Jika perlu header otorisasi, tambahkan di sini.
  //     // });
        
  //           const response: any = await putByPath(baseUrl,
  //             payload,
  //             '1d0b3bf6-f5cc-4b53-b94a-7c1bbeefc160',
  //             sc.token,
  //           );
        
  //           if (response && response.status === 200) {
  //             console.log("Data berhasil diperbarui di Path 3:", response);
  //           } else {
  //             console.error("Error submitting Path 3:", response);
  //           }
  //   } catch (error) {
  //     console.error("Error setting mode:", error);
  //   }
  // };

  const handleChange = async () => {
    setChecked((prevChecked) => {
      const newChecked = !prevChecked; // Pastikan toggle nilai terbaru
      const payload = { value: newChecked ? "OTOMATIS" : "MANUAL" };
  
      (async () => {
        try {
          const response: any = await putByPath(
            baseUrl,
            payload,
            "1d0b3bf6-f5cc-4b53-b94a-7c1bbeefc160",
            sc.token
          );
  
          if (response && response.status === 200) {
            console.log("Data berhasil diperbarui:", response);
          } else {
            console.error("Error submitting:", response);
          }
        } catch (error) {
          console.error("Error setting mode:", error);
        }
      })();
  
      return newChecked; // Update checked dengan nilai terbaru
    });
  };
  

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <table>
        <tbody>
          <tr>
            <td width="40%">
              <span
                className="caption-subject theme-font bold uppercase"
                style={{ marginLeft: "0px", fontSize: "15px" }}
              >
                Mode Kirim APKT :
              </span>
            </td>
            <td>
              <JqxSwitchButton
                onLabel={new String("OTOMATIS") as unknown as string}
                offLabel={new String("MANUAL") as unknown as string}
                // onLabel="OTOMATIS"
                // offLabel="MANUAL"                
                orientation="horizontal"
                // theme="classic"
                width={250}
                height={25}
                checked={checked}
                onChange={handleChange}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SwitchModeAPKT;

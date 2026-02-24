import type { RootState, AppDispatch } from "../app/store";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchDeviceLogs } from "../features/deviceLogs/deviceLogSlice";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export default function DeviceLogs() {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.deviceLogs,
  );

  useEffect(() => {
    dispatch(fetchDeviceLogs());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      <Card className="w-full rounded-2xl shadow">
        <CardTitle className="px-6 text-lg font-semibold">
          Device Logs
        </CardTitle>
        <CardContent className="px-6">
          <Accordion type="single" collapsible>
            {data.map((device) => (
              <AccordionItem key={device.device_id} value={device.device_id}>
                <AccordionTrigger>
                  {device.device_id} - {device.device_type}
                </AccordionTrigger>
                <AccordionContent>
                  {device.parsedLogs?.map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
            {/* {data.map((device) => (
            <div
              key={device.device_id}
              style={{
                border: "1px solid #ccc",
                marginBottom: 20,
                padding: 15,
                borderRadius: 8,
              }}
            >
              <h3>
                {device.device_id} - {device.device_type}
              </h3>

              <div
                style={{
                  background: "#111",
                  color: "#0f0",
                  padding: 10,
                  fontFamily: "monospace",
                  fontSize: 13,
                  maxHeight: 250,
                  overflowY: "auto",
                }}
              >
                {device.parsedLogs?.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </div>
            </div>
          ))} */}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

import React, { useMemo, useState } from "react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Box, ButtonBase, Chip, IconButton, Typography } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

interface MultiDatePickerProps {
    name: string;
    label: string;
    value: string[];
    onChange: (value: string[]) => void;
    erroSession?: string;
}

const COR_MAGENTA = "#ed145b";
const darkTheme = createTheme({ palette: { mode: "dark" } });
const diasSemana = ["D", "S", "T", "Q", "Q", "S", "S"];

const MultiDatePicker: React.FC<MultiDatePickerProps> = ({ name, label, value, onChange, erroSession }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [mesExibido, setMesExibido] = useState(() => dayjs().startOf("month"));
    const datasSelecionadas = useMemo(() => new Set(value), [value]);

    const diasDoMes = useMemo(() => {
        const primeiroDia = mesExibido.startOf("month");
        return [
            ...Array.from({ length: primeiroDia.day() }, () => null),
            ...Array.from({ length: mesExibido.daysInMonth() }, (_, index) => primeiroDia.add(index, "day")),
        ];
    }, [mesExibido]);

    const alternarData = (data: dayjs.Dayjs) => {
        const dataFormatada = data.format("DD/MM/YYYY");
        onChange(datasSelecionadas.has(dataFormatada)
            ? value.filter((item) => item !== dataFormatada)
            : [...value, dataFormatada].sort((a, b) => dayjs(a, "DD/MM/YYYY").valueOf() - dayjs(b, "DD/MM/YYYY").valueOf()));
    };

    return (
        <ThemeProvider theme={darkTheme}>
            <Box>
                <div className={`erroSession_${erroSession ?? name}`}></div>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 48, px: 1.75, border: "1px solid rgba(255,255,255,0.23)", borderRadius: "10px" }}>
                    <Typography component="span" variant="body2">{label}</Typography>
                    <IconButton aria-label={`Abrir ${label}`} onClick={() => setIsOpen((aberto) => !aberto)} edge="end">
                        <CalendarMonthIcon />
                    </IconButton>
                </Box>

                {isOpen && (
                    <Box sx={{ mt: 1, p: 1.5, border: "1px solid rgba(255,255,255,0.16)", borderRadius: "10px" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                            <IconButton aria-label="Mês anterior" onClick={() => setMesExibido((mes) => mes.subtract(1, "month"))}><ChevronLeftIcon /></IconButton>
                            <Typography component="strong" sx={{ textTransform: "capitalize" }}>{mesExibido.locale("pt-br").format("MMMM YYYY")}</Typography>
                            <IconButton aria-label="Próximo mês" onClick={() => setMesExibido((mes) => mes.add(1, "month"))}><ChevronRightIcon /></IconButton>
                        </Box>

                        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, textAlign: "center" }}>
                            {diasSemana.map((dia, index) => <Typography key={`${dia}-${index}`} variant="caption">{dia}</Typography>)}
                            {diasDoMes.map((data, index) => {
                                if (!data) return <Box key={`vazio-${index}`} />;

                                const selecionado = datasSelecionadas.has(data.format("DD/MM/YYYY"));
                                return (
                                    <ButtonBase key={data.format("YYYY-MM-DD")} onClick={() => alternarData(data)} sx={{ width: 34, height: 34, justifySelf: "center", borderRadius: "8px", bgcolor: selecionado ? COR_MAGENTA : "transparent", color: selecionado ? "#fff" : "inherit", "&:hover": { bgcolor: selecionado ? COR_MAGENTA : "rgba(255,255,255,0.12)" } }}>
                                        {data.date()}
                                    </ButtonBase>
                                );
                            })}
                        </Box>
                    </Box>
                )}

                {value.length > 0 && (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1 }}>
                        {value.map((data) => (
                            <Chip key={data} label={data} onDelete={() => onChange(value.filter((item) => item !== data))}
                                sx={{ bgcolor: COR_MAGENTA, color: "#fff", "& .MuiChip-deleteIcon": { color: "#fff" } }} />
                        ))}
                    </Box>
                )}
            </Box>
        </ThemeProvider>
    );
};

export default MultiDatePicker;

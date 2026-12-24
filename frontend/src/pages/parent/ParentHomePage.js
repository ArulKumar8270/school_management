import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Card, CardContent, Grid, MenuItem, TextField, Typography } from "@mui/material";
import DashboardSummary from "../shared/DashboardSummary";
import { getSelectedChild, setSelectedChildId } from "../../config/schoolModules";
import { INSTIKIT } from "../../theme/instikit";
import FeatureCatalog from "../../components/FeatureCatalog";
import { PARENT_FEATURE_GROUPS } from "../../config/featureCatalog";

const ParentHomePage = () => {
    const { currentUser } = useSelector((state) => state.user);
    const children = currentUser?.students || [];
    const [childId, setChildId] = useState(getSelectedChild(currentUser)?._id || "");
    const selected = children.find((c) => c._id === childId) || children[0];

    return (
        <div>
            {children.length > 0 && (
                <TextField
                    select
                    label="Selected child"
                    value={selected?._id || ""}
                    sx={{ mb: 3, minWidth: 240 }}
                    onChange={(e) => {
                        setSelectedChildId(e.target.value);
                        setChildId(e.target.value);
                    }}
                >
                    {children.map((child) => (
                        <MenuItem key={child._id} value={child._id}>{child.name}</MenuItem>
                    ))}
                </TextField>
            )}
            <DashboardSummary />
            <FeatureCatalog
                groups={PARENT_FEATURE_GROUPS}
                title="All Features"
                subtitle="Open any parent function from this list."
            />
            <Grid container spacing={2} sx={{ mt: 1 }}>
                {selected && (
                    <Grid item xs={12} md={6}>
                        <Card sx={{ borderRadius: "16px", bgcolor: INSTIKIT.maroon, color: "#fff" }}>
                            <CardContent>
                                <Typography variant="h6" sx={{ color: "#fff", fontWeight: 700 }}>{selected.name}</Typography>
                                <Typography sx={{ color: "rgba(255,255,255,0.9)" }}>Roll: {selected.rollNum}</Typography>
                                <Typography sx={{ color: "rgba(255,255,255,0.9)" }}>Class: {selected.sclassName?.sclassName || "—"}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                )}
            </Grid>
        </div>
    );
};

export default ParentHomePage;

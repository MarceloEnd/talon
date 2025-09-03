import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useHookPost } from "../hooks/useHookPost";

export const AudiencePage = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const { performPost, data, loading, error } = useHookPost('v2/audiences');

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if(name === '' || description === ''){
            alert(`Name: ${name}\nDescription: ${description}`);
        }
        else{
            const payload ={
                "name": name,
                "sandbox": true,
                "description": description,
            }
            performPost(payload);
            setName('');
            setDescription('');
        }
    };

    console.log(data)

    return(
    <>
        <Box
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            backgroundColor: '#f5f5f5',
        }}
        >
            <Paper elevation={3} sx={{ padding: 4, width: '100%', maxWidth: 500 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                Create Audience
                </Typography>
                <Box
                component="form"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                }}
                onSubmit={handleSubmit}
                >
                <TextField
                    label="Name"
                    variant="outlined"
                    fullWidth
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <TextField
                    label="Description"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
                <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                    {loading ? 'Saving...' : 'Save Audience'}
                </Button>
                {data && <Typography color="success.main" sx={{ mt: 2 }}>Audience created successfully!</Typography>}
                {error && <Typography color="error.main" sx={{ mt: 2 }}>An error occurred: {error.message}</Typography>}
                {data &&
                <Box>
                    <div>Account_id: {data.accountId}</div>
                    <div>Created: {data.created.slice(0, 10)}</div>
                    <div>CreatedIn3rdParty: {data.createdIn3rdParty.toString()}</div>
                    <div>Description: {data.description}</div>
                    <div>Id: {data.id}</div>
                    <div>Name: {data.name}</div>
                    <div>Sandbox: {data.sandbox.toString()}</div>
                </Box>
                }
                </Box>
            </Paper>
        </Box>
    </>
    );
}
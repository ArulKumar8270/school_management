import { useEffect, useState } from 'react';
import {
  Box, CircularProgress, TextField, Typography, Card, CardContent, Button,
  MenuItem, Select, FormControl, InputLabel,
} from '@mui/material';
import Popup from '../../../components/Popup';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import styled from 'styled-components';

const CollectFees = () => {
  const dispatch = useDispatch();
  const { status, currentUser, error } = useSelector((state) => state.user);
  const { studentsList } = useSelector((state) => state.student);
  const { sclassesList } = useSelector((state) => state.sclass);

  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [remarks, setRemarks] = useState('');
  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const safeStudentsList = Array.isArray(studentsList) ? studentsList : [];
  const safeSclassesList = Array.isArray(sclassesList) ? sclassesList : [];

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getAllStudents(currentUser._id));
      dispatch(getAllSclasses(currentUser._id, 'Sclass'));
    }
  }, [currentUser?._id, dispatch]);

  useEffect(() => {
    if (status === 'added') {
      setLoader(false);
      setMessage('✅ Fee recorded successfully');
      setShowPopup(true);
      setStudentId('');
      setClassId('');
      setAmount('');
      setRemarks('');
      dispatch(underControl());
    } else if (error) {
      setLoader(false);
      setMessage('⚠️ Failed to record fee');
      setShowPopup(true);
    }
  }, [status, error]);

  const handleStudentChange = (e) => {
    const id = e.target.value;
    setStudentId(id);
    const student = safeStudentsList.find((s) => s._id === id);
    if (student?.sclassName?._id) setClassId(student.sclassName._id);
  };

  const fields = {
    student: studentId,
    school: currentUser?._id,
    class: classId,
    amount: Number(amount) || 0,
    paymentMethod,
    date,
    remarks,
  };

  const submitHandler = (e) => {
    e.preventDefault();
    setLoader(true);
    dispatch(addStuff(fields, 'fees'));
  };

  return (
    <FormContainer>
      <StyledCard elevation={3}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom className="gradient-text">
            💵 Collect Fees
          </Typography>
          <Typography variant="body1" align="center" sx={{ mb: 3, color: '#666' }}>
            Record a fee payment for a student
          </Typography>
          <form onSubmit={submitHandler}>
            <FieldContainer>
              <FormControl fullWidth required>
                <InputLabel>Student</InputLabel>
                <Select value={studentId} onChange={handleStudentChange} label="Student">
                  <MenuItem value="">Select Student</MenuItem>
                  {safeStudentsList.map((s) => (
                    <MenuItem key={s._id} value={s._id}>
                      {s.name} (Roll: {s.rollNum}) - {s.sclassName?.sclassName ?? 'N/A'}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </FieldContainer>
            <FieldContainer>
              <FormControl fullWidth>
                <InputLabel>Class</InputLabel>
                <Select value={classId} onChange={(e) => setClassId(e.target.value)} label="Class">
                  <MenuItem value="">Select Class</MenuItem>
                  {safeSclassesList.map((c) => (
                    <MenuItem key={c._id} value={c._id}>{c.sclassName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </FieldContainer>
            <FieldContainer>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                inputProps={{ min: 0 }}
              />
            </FieldContainer>
            <FieldContainer>
              <FormControl fullWidth required>
                <InputLabel>Payment Method</InputLabel>
                <Select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} label="Payment Method">
                  <MenuItem value="Cash">Cash</MenuItem>
                  <MenuItem value="Online">Online</MenuItem>
                  <MenuItem value="Cheque">Cheque</MenuItem>
                  <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                </Select>
              </FormControl>
            </FieldContainer>
            <FieldContainer>
              <TextField
                fullWidth
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
              />
            </FieldContainer>
            <FieldContainer>
              <TextField fullWidth label="Remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)} multiline rows={2} />
            </FieldContainer>
            <SubmitButton type="submit" disabled={loader}>
              {loader ? <CircularProgress size={24} color="inherit" /> : 'Submit'}
            </SubmitButton>
          </form>
        </CardContent>
      </StyledCard>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </FormContainer>
  );
};

export default CollectFees;

const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 85vh;
  padding: 30px;
`;

const StyledCard = styled(Card)`
  max-width: 480px;
  width: 100%;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.15);
  .gradient-text { background: #9B1B4B; -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
`;

const FieldContainer = styled.div`margin-bottom: 18px;`;

const SubmitButton = styled(Button)`
  width: 100%;
  margin-top: 15px;
  background: #9B1B4B;
  color: white !important;
  font-weight: bold;
  padding: 12px;
  &:hover { background: linear-gradient(135deg, #1565c0, #388e3c); }
`;
